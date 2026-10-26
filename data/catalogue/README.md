# Product catalogue data template

Use one row per client-approved product in `products-template.csv`. This is a collection template; it does not import data into the site automatically.

## Required before adding a product to the live catalogue

- `product_name`: the client-approved product name.
- `category`: one of the four existing piece types below.
- `sku`: the client's stable stock code.
- `slug`: a unique, stable, lowercase URL value using letters, numbers, and hyphens. The site also uses this value as the cart and WhatsApp product ID, so do not change it after launch.
- `image_filenames`: at least one approved product image filename.
- `price_visibility` and `availability`: confirmed by the client. The current site displays all products as “Price on request”; use `on-request` unless the price display is updated to support another choice. Do not publish a product with unconfirmed availability.

## Optional product details

Leave any unconfirmed or unavailable value blank. Do not estimate, infer from a photo, or enter placeholders such as `N/A`, `unknown`, or `0`.

- `main_category`, `subcategory`: fill only when the client confirms the assignment.
- `description`, `material`, `purity`, `weight`, `stone_details`, `additional_specifications`: enter only details confirmed by the client. Put other confirmed specifications in `additional_specifications` as plain text, for example `Length: 18 in; Finish: matte`.
- `price`: a client-confirmed numeric value only. Leave blank when there is no approved price. No currency symbol is needed in this field.

`price_visibility` accepts `on-request`, `show`, or `hidden`. The current site only presents “Price on request”, so do not use `show` or `hidden` for published products until the product pages and enquiry views are updated to honor those settings. For availability, use the client's own confirmed wording; leave it blank while collecting data, and do not publish until it is confirmed.

## Category values

`category` is the existing broad piece-type filter and must be exactly one of: `necklaces`, `earrings`, `rings`, `bangles`.

`main_category`, when confirmed, must be one of: `gold`, `diamond`, `silver`, `gemstone`, `artifacts`, `coins`.

`subcategory` must use the exact slug from the selected main category in `lib/catalogue/products.ts`. Current values are `rings`, `earrings`, `bracelets`, `necklace`, `nose-pins`, `chains`, `bangles`, `pendants-and-sets`, `necklaces-and-sets`, `bangles-and-bracelets`, `mangalsutra`, `anklets`, `maang-tikka`, `waist-belts`, `haath-phool`, `crowns`, `accessories`, `silver-articles`, `idols`, `pooja-items`, `gifting-articles`, `silver-artifacts`, `gold-gift-artifacts`, `silver-coins`, and `gold-coins`. Only use a subcategory listed under that main category in the source. Gemstone currently has no subcategory labels; leave it blank until the client supplies and confirms them.

Do not infer a main category or subcategory from a product name or image. If a piece type does not fit one of the four `category` values, ask the client which existing display category to use before adding it.

## Product images

- Put client-approved image files in `public/images/products/` and enter filenames only in `image_filenames` (no folder path or URL).
- Use lowercase filenames based on the stable slug, with numbered views: `product-slug-01.jpg`, `product-slug-02.jpg`, and so on. Keep the same extension as the supplied image (`.jpg`, `.png`, or `.webp`).
- Separate multiple filenames with semicolons, for example `gold-bangle-01.jpg;gold-bangle-02.jpg`. The first filename is the primary image; later filenames are additional views.
- In the product source, set `image` to the primary path (for example `/images/products/gold-bangle-01.jpg`) and `images` to the ordered paths for all listed files.
- Use only client-owned or properly licensed product photography. Do not use the current Unsplash sample images for real inventory.
- The source data keeps `image` as the primary path for existing catalogue, detail, cart, and checkout views; `images` holds the complete ordered image set for a product.

The current product records are illustrative demo entries, not client inventory. The CSV is a collection template; there is no automatic importer. Once the client approves the rows, manually map them to `CatalogueProduct` entries in `lib/catalogue/products.ts`, put the approved image files under `public/images/products/`, and update the image paths. Replace demo entries rather than adding filler products to empty categories. Keep `isDemo: true` for samples and set it to `false` only for verified real products. The homepage features the first four source entries, so replacing those entries also updates its featured cards. Keep each approved slug stable after it is used in a product URL or cart.
