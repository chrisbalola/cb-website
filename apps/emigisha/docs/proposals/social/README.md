# Emigisha: social banners

Four directions for the cover images on LinkedIn, X, Facebook and YouTube. Each one leads with the products (Meneja, Talatala, StyledDoc) and uses the chosen tagline, "Software made simple. Priced fair. Here to help you succeed." (see `docs/product/TAGLINES.md`).

```
open apps/emigisha/docs/proposals/social/01-sunrise.html
open apps/emigisha/docs/proposals/social/02-bento.html
open apps/emigisha/docs/proposals/social/03-orbit.html
open apps/emigisha/docs/proposals/social/04-daylight.html
```

Each page shows its four banners. Add `?p=x`, `?p=linkedin`, `?p=facebook` or `?p=youtube` to see one at full size. The pages need internet access for their fonts.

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
node docs/proposals/social/render.mjs 03-orbit   # one direction
```

The product marks in `assets/` come from each product's repo. The product drawings are the ones from the site's product tiles.

## A: Sunrise

`01-sunrise.html`

![Sunrise](png/01-sunrise-x.png)

The website hero as a banner: the night sky, the gold glow and the horizon arc, with the three product drawings (Meneja's phone, Talatala's portraits, StyledDoc's pages) standing on the horizon. Closest to emigisha.com.

## B: Bento

`02-bento.html`

![Bento](png/02-bento-x.png)

One white card per product with its app icon, status and one line on what it does. The most informative of the four, and the easiest to read at LinkedIn's small size.

## C: Orbit

`03-orbit.html`

![Orbit](png/03-orbit-x.png)

The Emigisha symbol at the centre, with each product on its own ring. It says "one company, several products" without words, and a new product becomes a new ring.

## D: Daylight

`04-daylight.html`

![Daylight](png/04-daylight-x.png)

The light version: navy type on the site's light grey, product cards with their drawings, and soft sunlight from the top right. It stands out in dark-mode feeds, where the navy directions blend in.
