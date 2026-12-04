# Portfolio homepage

The homepage targets AI Product Engineer roles. Projects are independent work,
not employment history. Brebify leads, followed by Loomca and EstampaPaya.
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

## Loomca live preview

Only Loomca has a live iframe. The initial HTML contains the static image;
client initialization automatically creates a sandboxed iframe with
a fixed 1280 × 720 desktop viewport, scaled to its container via ResizeObserver.
The image remains visible until load. There are no manual preview controls.
A missing load event after 5 seconds restores the image and announces the timeout.
A load event clears the timer; a reported error also restores the image.

Cross-origin browsers can emit load even for blocked or failed content, so this
is a timeout fallback, not a guarantee of iframe health. No Loomca changes or
cross-origin message protocol are required.
Client navigation disconnects the observer, cancels the timer, and removes the
frame. Run `npm run test:preview` for deterministic timer/lifecycle tests (Node
22.14+ with native TypeScript stripping); use the live site for browser checks.
