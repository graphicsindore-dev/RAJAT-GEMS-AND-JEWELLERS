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
- `lib/cart/` - cart logic and the WhatsApp message
- `data/catalogue/` - CSV template and notes for collecting products from the client
- `public/images/rajat-logo.svg` - logo (replace the file, keep the name)

## Still to do

- The products and images in the catalogue are demo samples (Unsplash). Replace them with the client's real products and photos before launch.
- Confirm the brand story and each showroom's name, full address and Google Maps destination with the client before publishing.
- Add weight, size and hallmarking information only when the client confirms it for a specific product. Do not infer missing values from sample images.
- Confirm all remaining text (purity, policies, shipping and returns) with the client before publishing.
