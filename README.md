# Next.js + Shopify starter for a cold-chain cheese store

This starter uses **Next.js App Router**, **Tailwind CSS**, **repository pattern**, and the **Shopify Storefront API**.

## Included

- Home page with featured Shopify products
- Product detail page by Shopify handle
- Cart create/add/update/remove
- Redirect to Shopify checkout
- Clean repository-based architecture

## Project structure

```text
src/
  app/
    api/
    cart/
    products/[handle]/
  application/
    use-cases/
  components/
  core/
    contracts/
    entities/
  infrastructure/
    shopify/
      queries/
      repositories/
  lib/
```

## Repository pattern used here

- `core/contracts`: repository interfaces
- `infrastructure/shopify/repositories`: concrete Shopify implementations
- `application/use-cases`: business use cases
- `app`: UI and route handlers

## Environment variables

Copy `.env.example` to `.env.local` and fill these values:

```bash
cp .env.example .env.local
```

Required values:

- `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN`
- `SHOPIFY_STOREFRONT_ACCESS_TOKEN`
- `SHOPIFY_STOREFRONT_API_VERSION`

## How to get the Shopify Storefront token

1. In Shopify admin, go to **Settings > Apps and sales channels**.
2. Create a **custom app**.
3. Enable **Storefront API** access.
4. Grant storefront access to products, collections and cart.
5. Copy the **Storefront access token**.

## Local run

```bash
npm install
npm run dev
```

## Important production notes

- Checkout still runs in Shopify.
- Your storefront is headless, but Shopify remains the commerce backend.
- Americold should connect to Shopify fulfillment, not directly to the Next.js storefront.
- For real production, also add:
  - customer accounts or auth if needed
  - CMS/content sections
  - shipping policy pages
  - returns/refunds pages
  - analytics
  - SEO metadata per product
  - webhook listener for order events

## Suggested next step

Build a small admin or webhook worker that listens to Shopify order events and logs:

- paid order
- fulfillment requested
- tracking assigned
- delivered

That makes debugging the Americold flow much easier.
