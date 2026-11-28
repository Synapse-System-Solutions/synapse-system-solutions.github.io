# Synapse System Solutions website

The public site for Synapse System Solutions, live at https://synapse-system-solutions.github.io/

One static page (`index.html`) in English and Arabic: the **عربي / EN** button in the nav switches language and layout direction. Add `#ar` or `#en` to the URL to link straight to one language.

## Editing

- All text, styles and scripts are in `index.html`. Arabic copy lives in the `T` dictionary near the top of the main script.
- Before launch, fill in `CONTACT = {whatsapp:"", email:""}` in `index.html`. Until then the contact form only builds a message to copy.
- The contact form sends to the backend in [`backend/`](backend/README.md) once `API_URL` in `index.html` is set to its deployed address.
- Push to `main` and GitHub Pages republishes in about a minute.

## Credits

- Libraries from cdnjs and unpkg: three.js r128, GSAP 3.12.5 with ScrollTrigger, Lenis 1.1.13.
- Fonts: Clash Display and General Sans from Fontshare (ITF Free Font License); Alexandria and IBM Plex Sans Arabic from Google Fonts.
