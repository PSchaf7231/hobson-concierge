# Set & Forget Media storefront

- `index.html` is the storefront page. It builds its cards from `sites.js`.
- `maker.html` is the post maker: pick a site, save the 1080x1350 image, copy a caption.
- `sites.js` is the only file you edit to add a site or a caption.

## Add a site (about 2 minutes)
1. Take a screenshot of the site's homepage and save it in `images/` (for example `shot-newsite.jpg`).
2. Open `sites.js`, copy one block, change the name, words, link and image file name.
3. Save. The card and the post-maker entry appear on their own. No screenshot file means no card.

## Publish
Vercel: new project from this repo, Root Directory `sites/set-and-forget-storefront`, Framework "Other".
Send the screenshot and link to Claude and it can do steps 1 and 2 for you.
