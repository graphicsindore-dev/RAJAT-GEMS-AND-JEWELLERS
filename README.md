# Rajat Gems & Jewelleries website

Next.js website for Rajat Gems & Jewelleries (Indore). Ivory, champagne gold and black theme, with the client's SVG logo.

## Run it

You need Node.js (LTS).

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Pages

- `/` homepage
- `/jewellery` catalogue with category, search and sort
- `/products/[slug]` product page
- `/cart` enquiry bag
- `/checkout` review page that opens a WhatsApp message with the selected pieces

There is no payment or online ordering. The "cart" only saves items in the browser (localStorage) and the customer sends the enquiry on WhatsApp. The WhatsApp number is in `lib/cart/whatsapp.ts`.

## Where things are

- `lib/catalogue/products.ts` - all products and categories
- `lib/homepage/campaigns.ts` - replaceable homepage campaign image slots (currently sample photos)
- `lib/cart/` - cart logic and the WhatsApp message
- `data/catalogue/` - CSV template and notes for collecting products from the client
- `public/images/hero/` - sample campaign artwork and source files
- `public/images/rajat-logo.svg` - logo (replace the file, keep the name)

## Still to do

- The products and images in the catalogue are demo samples (Unsplash). Replace them with the client's real products and photos before launch.
- Replace the three homepage sample image slots with approved campaign photography before launch.
- Confirm the brand story, each showroom's name and complete address, and the destinations of the existing map links before publishing. A third showroom is still pending.
- Add weight, size and hallmarking information only when the client confirms it for a specific product. Do not infer missing values from sample images.
- Confirm all remaining text (purity, policies, shipping and returns) with the client before publishing.
