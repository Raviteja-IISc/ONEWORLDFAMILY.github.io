# ONEWORLDFAMILY — Yoga, Gym & Nutrition

A responsive, multi-page static storefront and visual content editor. It contains the ONEWORLDFAMILY homepage, personal yoga practice photo gallery, gym and nutrition learning pages, a searchable/filterable product catalogue, order review page and store policies. The supplied products, prices and inventory are illustrative starter entries, not confirmed products for sale.

## Preview or publish via GitHub Pages
1. Extract the ZIP into a new folder. Open `index.html` to preview in your browser.
2. Create a **new** GitHub repository for ONEWORLDFAMILY. Do not merge into the personal portfolio or RS Power Solutions repositories.
3. Upload all the files and the images folder to the new repository root, including the hidden `.nojekyll` file. Do not upload the archive itself or wrap files in an extra folder. Commit all site files together.
4. In repository Settings → Pages, configure GitHub Pages to deploy from your chosen branch and root folder. Wait for the deployment to finish. A GitHub Pages project site uses relative URLs; all included links work under a project subpath.
5. Bookmark the resulting site URL and its `/editor.html` page. Use Ctrl+F5 after deployments if you see outdated assets.

## Edit without HTML
Open `editor.html`. The sidebar manages:
- Brand name, tagline, support email, social links, Preview/Live payment mode
- Homepage text/photo and section headings
- Page headings
- Products: category, type, numeric price, currency, availability, product details, images, fulfillment and payment links
- Educational resources and external courses
- Yoga photo gallery (original personal photos are included; only publish if you have permission from everyone shown)
- Shipping, returns, privacy and wellbeing notices
- FAQ entries

Click **Download content.js** and replace only the existing `content.js` in your new GitHub repository. If your browser renames the download (such as content (1).js), rename it to content.js first. Commit and allow Pages to redeploy. Use the Import field or Save browser draft to continue later. The hosted private preview, if available, is separate from GitHub and is not automatically updated by downloading a content file.

The editor is not authenticated; it only creates a local edited data file. Publishing requires write access to the repository. Never place API secrets, payment card details, customer/order data or other nonpublic information in the content. Optional actual product photos can be uploaded to images/ and referenced using a relative path (avoid spaces in filenames) or HTTPS URL. The supplied generic store photos are AI-generated illustrative images, not verified merchandise photos. The yoga gallery contains the photos supplied by you; the site does not claim they are beginner instructions.

## Secure payment setup — after business and merchant authorization
The website is intentionally in **Preview** and no payment link is configured. It never collects or stores card details and does not simulate a successful payment.

1. Confirm the relevant business-registration, employment/work-pass, consumer protection, tax and health-related requirements and obtain necessary authorization before starting paid operations.
2. Open a legitimate merchant account with your preferred supported provider, such as Stripe or Razorpay, once eligible. Use that provider's own account onboarding and testing.
   - Stripe Payment Links: https://docs.stripe.com/payment-links
   - Razorpay Payment Links: https://razorpay.com/docs/payments/payment-links/
3. Create a hosted checkout for the correct product, price, currency, quantity, tax, shipping and merchant name. Use a reusable product checkout (such as Stripe Payment Links or a suitable Razorpay Payment Page). Individual Razorpay collection links may be per request/order: confirm reusability and expiry before publishing a link on a product page. For separate per-order creation, use a secure backend rather than sharing a generic static link.
4. Under Products & programs, enter the actual product information, image, price, currency, fulfillment and hosted payment link. Change that product's availability to Available when ready. Use the matching provider-owned link (supported hostnames: buy.stripe.com, rzp.io, pages.razorpay.com and pay.razorpay.com). No secret keys.
5. Update customer support email, shipping & delivery, cancellation, refund, privacy and fulfillment policies. Remove preview copy and fake prices. Update FAQs and headings to reflect actual availability. Configure provider-hosted receipt, customer contact/shipping collection, taxes and order terms.
6. Test the provider checkout in its test environment separately (never enter real card details in a test). Only switch the site's store mode to Live once ready and authorized. Live mode checks the required fields and disallows recognizable Stripe test links. The system cannot verify that a URL belongs to your merchant or matches the listed price; YOU must verify this before publication.
7. Customers select an available product and review it on checkout.html. The Continue to Stripe/Razorpay checkout button opens the provider's hosted page. Verify transactions and fulfillment in the provider's dashboard, not from visits or query parameters on this site.

This is a per-product hosted checkout flow, not a multi-product cart, inventory system, server-side order database or automatic delivery system. No order is treated as paid by a redirect. A full multi-product checkout or automated fulfillment requires a backend and verified provider webhooks. Do not put customer/order details in public files.

## Verification
JavaScript syntax and schema import/export round-trip verified. Simulated DOM tests passed for catalogue category/search, product details, preview-disabled checkout, synthetic live-checkout gating (no external transaction attempted), missing products, photo gallery, resource pages and editor additions/draft saving. All local HTML links and referenced assets checked. Live deployment/visual QA should be confirmed separately; payment providers and actual product availability are not set up.
