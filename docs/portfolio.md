# Portfolio homepage

The homepage targets AI Product Engineer roles. Projects are independent work,
not employment history. Kiloclip leads, followed by EstampaPaya and Brebify.
Smaller projects, including the weekend Open Game Arena, remain in the secondary
visual gallery. Home and `/projects/` share the catalog in `src/utils/Projects.ts`.

## Checks

Run `npm run dev` in one terminal, then `npm run test:portfolio` in another.
`PORTFOLIO_URL` can point the smoke tests at another local port or preview.
Also run `npm run lint`, `npm run build-types`, and `npm run build`.
Check home and Projects at 320, 390, 768, and 1440 pixels, including links,
image loading, keyboard focus, and horizontal overflow.

## Image provenance

The JPEGs in `public/assets/projects/` are browser screenshots captured during
this change. Brebify is its public charge builder with an illustrative 3D
counter card and empty form—no real llave or payment data. Loomca is its public
landing page, not a logged-in assistant or proof of response quality. Its page
contains an explicitly illustrative chat. EstampaPaya is its public 3D
configurator with no customer upload. Audio Split and Vocabulary Maze are local
application views. No private sessions or data are used. News Verifier and Open
Game Arena reuse existing project covers, not application screenshots. The
original EstampaPaya background remains used by its article. Unreferenced,
replaced homepage illustrations were removed.

## Local compatibility

The installed TypeScript rejects deprecated `baseUrl`; aliases already use
relative paths and do not require it. Cloudflare's Node compatibility supplies
`process` used by Astro's logger. Prebundling Astro's actions route avoids a
late SSR dependency optimization invalidating chunk URLs during first requests.
No dependencies were added or upgraded.

## Project preview

Featured projects (`Brebify` and `EstampaPaya`) render their static screenshots from `public/assets/projects/` inside a link that reveals a `"View ↗"` button on hover or keyboard focus to open the live website in a new tab. External iframes were removed so initial page loads stay fast and reliable.

Kiloclip plays its own Alto de Letras demo from the Kiloclip blog, self-hosted in
`public/assets/videos/` with its poster. It plays only while on screen, can be
paused, and stays on the poster under reduced motion. It links to the public 3D studio; no private GPX, photos or location data are used.
