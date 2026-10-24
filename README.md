# Rajat Gems and Jewelleries — Homepage Prototype

A responsive Next.js homepage prototype based on the agreed premium direction:
ivory, champagne gold, and black, with the client's supplied SVG logo.

## Run locally

1. Install Node.js (current LTS).
2. Open a terminal in this folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open `http://localhost:3000`

## Logo location

The supplied logo is already placed at:

`public/images/rajat-logo.svg`

In Next.js, files inside `public` are served from the site root, so it is referenced as:

`/images/rajat-logo.svg`

Replace that file if the client provides a revised SVG. Keep the same filename to avoid changing the code.

## Prototype status

This is a visual homepage prototype, not a production store. It includes responsive sections and a front-end appointment form interaction. It does NOT yet send bookings, persist products, process payments, or manage real orders. Cart, wishlist, newsletter, and product enquiry controls are placeholders until their backend is implemented.

Product photos currently use remote Unsplash image URLs as illustrative placeholders. Replace them with licensed/client-owned product photography before launch. Text about trust, history, certifications, gold rates, pricing, and policies must be confirmed by the client before publication.

## Planned next steps

1. Approve homepage layout and visual direction.
2. Replace placeholder images and copy with verified client assets.
3. Implement product/category pages and database.
4. Implement admin permissions and catalogue management.
5. Connect secure checkout/payment verification.
6. Connect appointment availability, booking persistence, and notifications.
