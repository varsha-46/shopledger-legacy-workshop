# Repository Guidelines

## Project Structure & Module Organization

This repository is a small Node.js and Express application. `server.js` wires the HTTP server and serves the browser app. API endpoints live in `routes/`; reusable business logic lives in `lib/`. The UI is in `public/index.html`, `public/js/app.js`, and `public/css/style.css`. `config.js` holds shop, tax, inventory, and coupon settings. `data/db.json` is the file-backed application store. Architecture diagrams are in `docs/`, and automated tests live in `test/`.

## Build, Test, and Development Commands

- `npm install` installs dependencies listed in `package.json`.
- `npm start` runs the app at the configured port, defaulting to `3000`.
- `npm test` runs the automated tests with Node’s built-in test runner.

For code changes, run `npm test` and review the affected API or browser flow.

## Coding Style & Naming Conventions

Follow the existing CommonJS and Express patterns. Use `require`/`module.exports`, `var`, semicolons, and single-quoted JavaScript strings. Use two-space indentation. Name route files after their resource or feature, such as `routes/orders.js`, and library modules after their responsibility, such as `lib/inventory.js`. Keep route handlers focused on request handling and place reusable calculations or state operations in `lib/`. No formatter or linter is configured.

## Testing Guidelines

Tests use Node’s built-in test runner. Put test files under `test/` with descriptive names such as `invoice.test.js`, and run them with `npm test`. Pay particular attention to totals, stock changes, cancellation, and Khata balances when changing order behavior.

## Commit & Pull Request Guidelines

Recent commits use short, lowercase, imperative summaries, for example `support hsn gst slabs and coupon maxDiscount caps`. Follow that style and describe one focused change per commit. Pull requests should explain the behavior changed, list manual or automated checks performed, and include screenshots for visible UI changes. Call out changes to `config.js` or `data/db.json` explicitly.

## Security & Configuration

Do not commit real credentials or customer data. `config.js` contains an admin key and business settings, so review it before sharing or deploying. Changes to `data/db.json` affect the app’s stored catalog, orders, and customer balances. Preserve existing data unless a task explicitly requires a data migration.
