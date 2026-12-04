# Adding products

Collect the client's products in `products-template.csv` (one row per product). Nothing imports this file automatically. After the client approves the rows, copy them by hand into `lib/catalogue/products.ts`.

## Must have for every product

- `product_name`
- `category` - one of `necklaces`, `earrings`, `rings`, `bangles`
- `sku` - client's stock code
- `slug` - lowercase letters, numbers and hyphens only. It is used in the product URL and as the cart/WhatsApp product ID, so don't change it after launch.
- `image_filenames` - at least one image
- `price_visibility` and `availability` - confirmed by the client. Don't publish a product until availability is confirmed.

## Optional

Leave a field empty if the client hasn't confirmed it. Don't guess from the photo, and don't write `N/A` or `0`.

- `main_category`: `gold`, `diamond`, `silver`, `gemstone`, `artifacts` or `coins`
- `subcategory`: must match one of the subcategories listed under that main category in `lib/catalogue/products.ts`. Gemstone has none yet.
- `description`, `material`, `purity`, `weight`, `size`, `stone_details`, `hallmarking_details`, `additional_specifications` (plain text, e.g. `Length: 18 in; Finish: matte`)
- `price`: number only, no currency symbol

The site currently shows "Price on request" for everything, so use `on-request` for `price_visibility`. `show` and `hidden` will only work after the product pages are updated.

## Images

1. Put the files in `public/images/products/`.
2. Name them after the slug: `gold-bangle-01.jpg`, `gold-bangle-02.jpg`, ...
3. In the CSV, write filenames only, separated by `;`. The first one is the main image.
4. In `products.ts`, set `image` to the main path (`/images/products/gold-bangle-01.jpg`) and `images` to the full list.

Use only photos the client owns or has a licence for.

## Demo products

The current entries in `products.ts` are samples, not real stock. Keep `isDemo: true` for samples and set it to `false` only for verified products. Replace the demo entries instead of adding to them. The homepage shows the first four products, so replacing those updates the homepage too.
