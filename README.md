<h1 align="center">Rinrobou-Studios-Storefront</h1>

<p align="center">
    <img src="src/assets/logo.png" width="25%">
</p>

A Node.js storefront for Rinrobou Studio, with a Product Catalog, Showcase, About Me, Stripe checkout, shipping quotes, and commission requests with file attachments. Includes an admin panel to manage the storefront and customer commissions and orders.

# Synopsis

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

The website will also integrate a system for inventory and order tracking through a database. The database will track all orders, subsequent attributes, and inventory alongside an email notification system that will notify the client when an order is placed and send confirmations/ updates when a customer purchases off the website.

<table>
  <tr>
    <td align="center" width="33%">
      <img src="src/assets/rinrobou-erd.png" width="100%">
      <br>
      <em>Figure 2: Entity-Relationship Diagram</em>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/rinrobou-rs.png" width="70%">
      <br>
      <em>Figure 3: Relational Database Schema</em>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/rinrobou-ds.png" width="100%">
      <br>
      <em>Figure 4: Physical Database Schema</em>
    </td>
  </tr>
</table>

The website will also provide the customers with a dashboard that easily allows them to view purchased orders, announcements, updates and promotions. The dashboard should be personalized for each customer that makes an account with the website or has a guest code.

# Timeline

The development of the website follows an Agile development approach, utilizing Jira to organize project requirements, prioritize tasks, and track development progress. The website will be developed and tested across a year, split into 2 semesters of 5 sprints with each sprint spanning 2 weeks.

The project backlog consists of epics, user stories, tasks, and subtasks that outline the functional and technical requirements of the storefront.

<p align="center">
    <img src="src/assets/jira-backlog.png" width = 750>
    <br>
    <em>Figure 5: Jira project backlog.</em>
</p>

## Sprint00: Prototyping (9/21/2026 - 10/4/2026)
- Created Product Charter to establish project objectives, scope, and requirements.
- Created Figma prototype of the website's user interface.
    - Depicts all planned features of the software.
    - Demonstrates the user flow of each page.
    - Includes 15 total pages of the website.
    - Reflects the client's requested aesthetic and branding.

<p align="center">
    <img src="src/assets/figma-example.png" width = 550>
    <br>
    <em>Figure 6: Figma prototype of the Portfolio page.</em>
</p>

## Sprint01: Planning (10/5/2026 - 10/18/2026)
- Filled Jira backlog with planned stories in each sprint.
- Organized user stories into their respective sprints.
- Established development priorities and expected deliverables.

## Sprint02: Page Creation (10/19/2026 - 11/1/2026)
- Created and established the frontend structure of each website page.
    - Assigned individual pages to each team member.
    - Implemented page layouts using HTML elements, including text, buttons, forms, and images.
    - Styled pages using CSS to maintain consistency with the Figma prototype.
    - Established the foundation for functionality to be implemented in the following sprint.

## Sprint03: Page Functionality (11/2/2026 - 11/15/2026)
- Implemented functionality for individual website pages.
    - Established page linking and navigation.
    - Implemented user flows between pages.
    - Added interactive functionality to frontend components.

## Sprint04: Page Adjustments and Local Testing (11/16/2026 - 11/29/2026)
- Refined frontend layouts, styling, and functionality.
- Conducted local database testing for pages requiring database integration.
- Identified functionality issues and areas requiring further development.

## Sprint05: Adjustments (1/25/2027 - 2/7/2027)
- Refine existing website features based on client feedback.
- Address outstanding issues from the previous semester.
- Improve frontend and backend integration.
- Complete remaining planned functionality.

## Sprint06: Testing (2/8/2027 - 2/21/2027)
- Conduct functional and integration testing.
- Test customer and administrative workflows.
- Verify database operations and data consistency.
- Identify and resolve software defects.
- Evaluate website usability and responsiveness.

## Sprint07: Hosting (2/22/2027 - 3/7/2027)
- Configure the website hosting environment.
- Deploy the website and establish production database connectivity.
- Configure environment variables and third-party integrations.
- Verify website functionality within the hosted environment.

## Sprint08: Final Adjustments (3/8/2027 - 3/21/2027)
- Address issues identified during testing and deployment.
- Incorporate final client feedback.
- Refine website performance, usability, and visual consistency.
- Conduct final acceptance testing.

## Sprint09: Client Handoff (3/22/2027 - 4/4/2027)
- Deliver the completed website to the client.
- Provide technical and user documentation.
- Demonstrate website functionality and administrative tools.
- Provide instructions for website maintenance and management.
- Obtain final client approval.

## Key Milestones
| Milestone | Associated Sprints | Deliverables | Status |
|---|---|---|---|
| Project Planning and Prototyping | Sprint 00–01 | Product Charter, Figma prototype, and Jira backlog | ✅ Reached |
| Frontend Development | Sprint 02 | Creation and styling of all website pages | ✅ Reached |
| Functional Website Prototype | Sprint 03 | Page functionality, navigation, and user flow | ✅ Reached |
| Initial Database Integration and Testing | Sprint 04 | Frontend refinements and local database testing | ✅ Reached |
| Feature Completion | Sprint 05 | Remaining functionality and website adjustments | ⏳ Pending |
| System Testing | Sprint 06 | Functionality verification and defect resolution | ⏳ Pending |
| Website Deployment | Sprint 07 | Website hosting and production environment configuration | ⏳ Pending |
| Final Product Completion | Sprint 08 | Final adjustments and client feedback implementation | ⏳ Pending |
| Client Handoff | Sprint 09 | Final product delivery and documentation | ⏳ Pending |

# System Requirements

- Node.js 22.6 or newer
- npm
- A MySQL database reachable by the server
- Stripe and Shippo credentials to exercise checkout and shipping integrations

# Getting started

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

# Development

- `npm run dev` starts the server with Node's watch mode.
- `npm start` starts the server without watch mode.
- The server serves the storefront pages and TypeScript browser clients; no separate frontend build step is currently required.
- Keep server-side secrets in environment variables. Never put Stripe or Shippo secret keys in browser code.
- The main application entry point is `storefront-server.ts`. Checkout and shipping code is in `checkout/`, commission request handling is in `commission/`, and shared MySQL setup is in `database.ts`.
- The server creates tables at startup using `checkout/checkout-schema.sql` and `commission/commission-schema.sql`. Include these files in deployments. Schema changes to existing databases require a separate migration.

# Testing

Run the TypeScript check from the repository root:

```sh
npm run typecheck
```

Run the schema initialization tests with:

```sh
node --experimental-strip-types --test database.test.mjs
```

# Deployment

There is no provider-specific deployment configuration in this repository. Deploy the application to a Node.js host or VM that meets the requirements above:

1. Install the supported Node.js version and run `npm ci` in the repository root.
2. Provision a MySQL database and provide the database connection values as environment variables. The application creates its tables at startup, so the database account must have the necessary DDL privileges.
3. Configure the required shipping origin/package settings, `SHIPPO_API_TOKEN`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `PUBLIC_BASE_URL` for the deployment. Set `PUBLIC_BASE_URL` to the public site origin, without a path. Use HTTPS for a live Stripe integration.
4. Configure the Stripe webhook to call `POST /api/webhooks/stripe` on the public site and set the matching signing secret in `STRIPE_WEBHOOK_SECRET`.
5. Start the process with `npm start`, setting `PORT` if the host assigns a port. Put it behind the host's HTTPS reverse proxy/load balancer as appropriate.
6. Provide writable, persistent storage for `commission-uploads/`. Uploaded commission attachments are stored there and are not served from the public site; preserve this data across restarts and deployments.
7. Verify the deployed site, database connectivity, shipping quotes, Stripe test checkout, and webhook handling before switching to live credentials.

Live Stripe payments are disabled unless both `ENABLE_LIVE_PAYMENTS=true` and `LIVE_PRICING_CONFIRMED=true` are explicitly set. Before enabling them, verify live pricing, shipping configuration, and matching live Stripe/Shippo credentials. Keep all secrets in the hosting provider's secret/environment-variable manager, not in source control.

# Authors

| Name | Role | GitHub |
|---|---|---|
| Calvin Thao | Team Leader / Developer | [@CalvinThao235](https://github.com/CalvinThao235) |
| Ruyi Chen | Developer | [@KangaRuyi](https://github.com/KangaRuyi) |
| Nathan Gumataotao | Developer | [@NGumataotao23](https://github.com/NGumataotao23) |
| Kenny Pei | Developer | [@knchpei](https://github.com/knchpei) |
| Henry Vo | Developer | [@h-mm-v](https://github.com/h-mm-v) |
| Calvin Voong | Developer | [@calvinv05](https://github.com/calvinv05) |