# Synapse System Solutions website

The public site for Synapse System Solutions, live at https://synapse-system-solutions.github.io/

Two static pages in English and Arabic, sharing one stylesheet and one script:

| Page | Sections |
| --- | --- |
| `index.html` | Hero, the problem, chats → tracked flow, the four products in short, contact form |
| `products.html` | Local AI development, Ticketing systems, Booking systems, Forward deployed engineers |

The **عربي / EN** button in the nav switches language and layout direction, and the choice carries across pages. Add `#ar` or `#en` to a URL to link straight to one language.

## Editing

- Page text is in each page's HTML. Styles are in `css/site.css`, scripts in `js/site.js`. Arabic copy lives in the `T` dictionary near the top of `js/site.js`: add an entry for every new English string, keyed by the exact English text.
- The header and footer are repeated in both pages: change both when you edit them.
- If a send fails, the form keeps what the visitor typed and shows one line offering to try again or call 055 001 3020. The number is set as `PHONE`/`TEL` in the form block of `js/site.js`.
- The contact form sends to the backend in [`backend/`](backend/README.md) once `API_URL` in `js/site.js` is set to its deployed address.
- Push to `main` and GitHub Pages republishes in about a minute.

## Credits

- Libraries from cdnjs and unpkg: three.js r128, GSAP 3.12.5 with ScrollTrigger, Lenis 1.1.13.
- Fonts: Barlow (SIL Open Font License, `fonts/Barlow-OFL.txt`), self-hosted; Alexandria and IBM Plex Sans Arabic from Google Fonts.
