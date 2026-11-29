# Emigisha: social banners

Three directions for the cover images on LinkedIn, X, Facebook and YouTube. Each one leads with the products (Meneja, Talatala, StyledDoc) and uses the chosen tagline, "Software made simple. Priced fair. Here to help you succeed." (see `docs/product/TAGLINES.md`).

```
open apps/emigisha/docs/proposals/social/01-bento.html
open apps/emigisha/docs/proposals/social/02-orbit.html
open apps/emigisha/docs/proposals/social/03-showcase.html
```

Each page shows its four banners. Add `?p=x`, `?p=linkedin`, `?p=facebook` or `?p=youtube` to see one at full size. The pages need internet access for their fonts.

## Decision (29 Nov 2026)

C, Showcase (`03-showcase.html`), on every platform. The files to upload are `png/03-showcase-*.png`.

## Files

Upload-ready PNGs are in `png/`, named `<direction>-<platform>.png`.

| Platform              | File size   | Notes                                                                 |
| --------------------- | ----------- | --------------------------------------------------------------------- |
| LinkedIn company page | 2256 × 382  | 2× of 1128 × 191. The logo covers the bottom left.                    |
| X header              | 3000 × 1000 | 2× of 1500 × 500. The profile picture covers the bottom left.         |
| Facebook page cover   | 1640 × 624  | 2× of 820 × 312. Phones show only the middle two thirds.              |
| YouTube channel art   | 2560 × 1440 | Everything important sits in the middle 1546 × 423, shown everywhere. |

Every layout keeps text and products out of the areas each platform covers or crops.

To regenerate after a change, run this from `apps/emigisha`. It uses the installed Google Chrome and the Playwright copy pnpm installed for Next.js.

```
node docs/proposals/social/render.mjs            # all directions
node docs/proposals/social/render.mjs 02-orbit   # one direction
```

The product icons in `assets/` come from each product's repo. Meneja's is the avatar from its logo pack (`meneja/docs/brand/logo/`), the amber mark on its brand dark `#201C18`.

## A: Bento

`01-bento.html`

![Bento](png/01-bento-x.png)

One white card per product with its app icon, status and one line on what it does. The most informative of the three, and the easiest to read at LinkedIn's small size.

## B: Orbit

`02-orbit.html`

![Orbit](png/02-orbit-x.png)

The Emigisha symbol at the centre, with each product on its own ring. It says "one company, several products" without words, and a new product becomes a new ring.

## C: Showcase

`03-showcase.html`

![Showcase](png/03-showcase-x.png)

The app icons, large, with their names under them. The logo and tagline sit smaller to the side. No illustrations, no descriptions, no decoration.

## Removed

Sunrise (product drawings on the night sky) and Daylight (light background with drawings), on 29 Nov 2026: too busy.
