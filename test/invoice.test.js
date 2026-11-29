const assert = require('node:assert/strict');
const test = require('node:test');
const store = require('../lib/store');
const invoice = require('../lib/invoice');

const db = store.read();

test('invoice totals match the amounts stored when each order was billed', function () {
  for (const order of db.orders) {
    const figures = invoice.computeInvoiceFigures(order);

    assert.equal(figures.subtotal, order.subtotal, 'subtotal for order #' + order.id);
    assert.equal(figures.discount, order.discount, 'discount for order #' + order.id);
    assert.equal(figures.tax, order.tax, 'GST for order #' + order.id);
    assert.equal(figures.total, order.total, 'total for order #' + order.id);
  }
});

test('invoice uses HSN slabs and coupon caps for reported orders', function () {
  const orders = new Map(db.orders.map(function (order) {
    return [order.id, invoice.computeInvoiceFigures(order)];
  }));

  assert.equal(orders.get(1002).tax, 45.90);
  assert.equal(orders.get(1002).discount, 102);
  assert.equal(orders.get(1004).discount, 150);
  assert.deepEqual(orders.get(1001).rows.map(function (row) { return row.gstPercent; }), [18, 5]);
  assert.deepEqual(orders.get(1007).rows.map(function (row) { return row.gstPercent; }), [12, 5]);
});

test('printed invoice shows separate CGST and SGST amounts', function () {
  const order = db.orders.find(function (item) { return item.id === 1002; });
  const html = invoice.render(order);

  assert.match(html, /<td>CGST<\/td><td class="r">₹22\.95<\/td>/);
  assert.match(html, /<td>SGST<\/td><td class="r">₹22\.95<\/td>/);
});

test('invoice preserves a stored discount when its coupon is now inactive', function () {
  const figures = invoice.computeInvoiceFigures({
    items: [{ name: 'Historical item', price: 1000, qty: 1, hsn: '0902' }],
    coupon: 'DIWALI20',
    discount: 250,
    subtotal: 1000,
    tax: 135,
    total: 885
  });

  assert.equal(figures.discount, 250);
  assert.equal(figures.tax, 135);
  assert.equal(figures.total, 885);
});
