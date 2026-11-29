# GRIPCON — Premium Tile Adhesive (by The Homez, Orai)

Static showroom-style website. No framework needed; deploys as-is to Vercel / Netlify / GitHub Pages.

## Pages
`index` · `products` · `product-303` · `product-g307` · `applications` · `calculator` · `about` · `faq` · `contact`

## Edit
- Contact details (phone, WhatsApp, email, address): `assets/js/config.js`
- Page content / layout: `tools/build.mjs`, then run `node tools/build.mjs` to regenerate the HTML files
- Styles: `assets/css/style.css`

## To confirm with the client
- Email and full address (phone +91 9118115786 is already added)
- Technical data sheets (mixing ratio, pot life, open time, bond strength, coverage) and ISO certificate copy
- Whether G307 is also approved for exterior / wet-area use (currently only claims what is printed on the pack)
- Dealer/stockist list, social media links, real site photos

## Also included
Hero slider (4 auto slides), Privacy Policy, Terms & Conditions (drafts — get them reviewed by the client), 404 page, sitemap.xml, robots.txt, footer credit "Designed & developed by OrbitCore".
Set the real domain in `SITE_URL` in `tools/build.mjs` when it is connected.
