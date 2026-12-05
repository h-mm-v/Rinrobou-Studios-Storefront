<h1 align="center">Rinrobou-Studios-Storefront</h1>

<p align="center">
    <img src="src/assets/logo.png" width="25%">
</p>

A Node.js storefront for Rinrobou Studio, with a Product Catalog, Showcase, About Me, Stripe checkout, shipping quotes, and commission requests with file attachments. Includes an admin panel to manage the storefront and customer commissions and orders.

## Problem

The client, Rinrobou Studios, is a small business operating at home, specializing in art commissions on popular commission platform, VGen. As part of their rebrand, the client wants to start selling physical artworks such as prints and acrylics. 

However, VGen only offers digital commissions, so the client has to use alternative platforms like Etsy to sell their physical artworks as well as use manual counting to track their inventory. The client sees this as an issue for the future once physical order capability is in production. Managing many different websites along with manually keeping track of inventory will be stressful for the client and having to navigate through multiple websites will be confusing and inconvenient for customers.

<p align="center">
    <img src="src/assets/vgen.co_rinroboustudios.png" width = 700>
    <br>
    <em>Figure 1: Rinrobou Studios' existing VGen storefront.</em>
</p>

## Solution

The client wants a website that allows customers to make both digital and physical orders. 

The website will be a customer-facing website that reflects the business’ unique aesthetic and character while integrating modern design and product content. 

The website will also integerate a system for inventory and order tracking through a database. The database will track all orders, subsequent attributes, and inventory alongside an email notification system that will notify the client when an order is placed and send confirmations/ updates when a customer purchases off the website.

<p>
    <img src="src/assets/rinrobou-erd.png" width = 550>
     <br>
    <em>Figure 2: Entity-Relationship Diagram (ERD) of the storefront database.</em>
</p>
<p>
    <img src="src/assets/rinrobou-rs.png" width = 500>
    <br>
    <em>Figure 3: Relational database schema illustrating table structures and relationships.</em>
</p>
<p>
    <img src="src/assets/rinrobou-ds.png" width = 550>
    <br>
    <em>Figure 4: Physical database schema illustrating table structures, data types, primary and foreign keys, and relationships..</em>
</p>

The website will also provide the customers with a dashboard that easily allows them to view purchased orders, announcements, updates and promotions. The dashboard should be personalized for each customer that makes an account with the website or has a guest code.

## Timeline



## System Requirements

- Node.js 22.6 or newer
- npm
- A MySQL database reachable by the server
- Stripe and Shippo credentials to exercise checkout and shipping integrations

## Getting started

1. Install dependencies from the repository root:

   ```sh
   npm ci
   ```

2. Create a local `.env` file using `.env.example` as a reference. Replace every sample value with your own configuration; do not commit `.env` or share API keys.
3. Configure the database values `HOST`, `DB_PORT`, `USER`, `PASSWORD`, and `DATABASE`. The database account needs permission to create and update the storefront tables.
4. For checkout, configure Stripe and Shippo test credentials and the shipping origin/package values. Set `PUBLIC_BASE_URL` to `http://localhost:3000` for local work.
5. Start the development server:

   ```sh
   npm run dev
   ```

   Open `http://localhost:3000`. The server initializes the commission and checkout tables on startup. It listens on port `3000` by default; set `PORT` to use another port.

## Development

- `npm run dev` starts the server with Node's watch mode.
- `npm start` starts the server without watch mode.
- The server serves the storefront pages and TypeScript browser clients; no separate frontend build step is currently required.
- Keep server-side secrets in environment variables. Never put Stripe or Shippo secret keys in browser code.
- The main application entry point is `storefront-server.ts`. Checkout and shipping code is in `checkout/`, commission request handling is in `commission/`, and shared MySQL setup is in `database.ts`.
- The server creates tables at startup using `checkout/checkout-schema.sql` and `commission/commission-schema.sql`. Include these files in deployments. Schema changes to existing databases require a separate migration.

## Testing

Run the TypeScript check from the repository root:

```sh
npm run typecheck
```

Run the schema initialization tests with:

```sh
node --experimental-strip-types --test database.test.mjs
```

## Deployment

There is no provider-specific deployment configuration in this repository. Deploy the application to a Node.js host or VM that meets the requirements above:

1. Install the supported Node.js version and run `npm ci` in the repository root.
2. Provision a MySQL database and provide the database connection values as environment variables. The application creates its tables at startup, so the database account must have the necessary DDL privileges.
3. Configure the required shipping origin/package settings, `SHIPPO_API_TOKEN`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `PUBLIC_BASE_URL` for the deployment. Set `PUBLIC_BASE_URL` to the public site origin, without a path. Use HTTPS for a live Stripe integration.
4. Configure the Stripe webhook to call `POST /api/webhooks/stripe` on the public site and set the matching signing secret in `STRIPE_WEBHOOK_SECRET`.
5. Start the process with `npm start`, setting `PORT` if the host assigns a port. Put it behind the host's HTTPS reverse proxy/load balancer as appropriate.
6. Provide writable, persistent storage for `commission-uploads/`. Uploaded commission attachments are stored there and are not served from the public site; preserve this data across restarts and deployments.
7. Verify the deployed site, database connectivity, shipping quotes, Stripe test checkout, and webhook handling before switching to live credentials.

Live Stripe payments are disabled unless both `ENABLE_LIVE_PAYMENTS=true` and `LIVE_PRICING_CONFIRMED=true` are explicitly set. Before enabling them, verify live pricing, shipping configuration, and matching live Stripe/Shippo credentials. Keep all secrets in the hosting provider's secret/environment-variable manager, not in source control.

