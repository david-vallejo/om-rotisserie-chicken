# Om! Rotisserie Chicken, by Terrific Websites

Restaurant site for ¡Om! Rotisserie Chicken inside Cali Eatery, Riverview, FL.
Built with [Astro](https://astro.build) on the Terrific Websites template pattern.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
```

Uses Astro 5 (works on Node 22.17).

## Edit it

| What | Where |
| --- | --- |
| Name, phone, address, hours, Toast order link, socials, domain | `src/data/site.js` |
| Combos, whole chicken, grill, soup & salad, sides and prices | `src/data/menu.js` |
| Colors and fonts | top of `src/styles/global.css` |
| Logo / mascot | `public/images/om-logo.png`, `public/images/om-mascot.png`, `public/favicon.png` |

Shared pieces (header, footer, combos, sides, menu section, visit band…) live in
`src/components/`, the same way the dotcom sites use `.cfm` includes.

## Pages

`/` · `/menu/` · `404`

## Before launch

- Add the phone number in `site.js` (it's hidden everywhere while blank).
- Confirm hours and add social links.
- Set `url` to the live domain.
- The board lists sides at $4.99; the Toast page shows $5.99. Match whichever is current.
- No food photos yet. Drop some in `public/images/` and add them to the home page.
