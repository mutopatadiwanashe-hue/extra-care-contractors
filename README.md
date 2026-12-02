# Extra Care Contractors website

Plain HTML, CSS and JavaScript. No installation needed.

## Open it in VS Code
1. Unzip the folder and open it in VS Code (File > Open Folder).
2. Install the "Live Server" extension.
3. Right-click `index.html` and choose "Open with Live Server".
(The fonts load from Google Fonts, so the first view needs internet.)

## Folders
- `index.html` Home, `about.html` Who we are, `services.html` What we do, `projects.html` Our projects,
  `people.html` Our people, `sustainability.html` Sustainability, `contact.html` Contact us and the quotation form
- `css/style.css` all colours and layout. The colours are at the top (`:root`). `--green` is the BAM-style green,
  `--tint` is the subtle green laid over every picture.
- `js/main.js` menu, parallax, picture reveal, project filter, quotation form and the chat assistant
- `images/` your pictures, `video/ecco-video.mp4` your original video (copied as is, not re-compressed)

## What is already in
- Your logo on a transparent background (`images/logo.png`); the original is `images/logo-original.jpg`
- Video on the first page, plus the sawing photo, both with the green tint and green subtitle
- Parallax bands on every page, and a green panel that wipes off each picture as it scrolls into view
- Who we are follows the Mace-style structure; section subtitles and picture captions use the BAM-style green
- Quotation form (name, phone, type of job, location, details) that sends to WhatsApp or email
- Chat assistant with ready-made answers. Anything it cannot answer goes to the company WhatsApp.
- "Formed 14 March 2020" and "Open 24 hours" on Who we are, Contact and the footer

## Project names
- Stonridge: timber roof truss pictures (`hero.jpg`, `roof-1` to `roof-5`, `roof-7`)
- Glenwood Park: black roof sheeting (`roof-8.jpg`)
- East View: glass building with steel framing (`cover-1`, `cover-2`, `cover-3`)
- Ashdon Park: finished roof sheeting and ceiling (`roof-9.jpg`, `fit-3.jpg`)
- Seke: open-ground site walk (`poster.jpg`) - replace with a real Seke photo when you have one
- Rugare: timber roof framing (`roof-6.jpg`, `safety-1.jpg`) - replace with real Rugare photos when you have them
- The team video now sits on the Who we are page (and as the home page hero).
- Home page: the video, then a row of four photos with the green tint.

## Still to add
- Leadership names and positions: search `people.html` for `[Full name]` and `[Position]`
- Facebook and TikTok links (they are shown as text now): search the `.html` files for "TikTok"
- Real customer reviews and numbers, when you have them (none were invented)

## Change phone numbers or email
Edit the `ECCO` block at the top of `js/main.js` (quotation form and chat), then search the `.html` files for the
old number (header, footer, Contact page).

## Later: real AI replies in the chat
The chat box answers from the list in `js/main.js` (`ANSWERS`). To answer any question with a real AI model, add a small
server that holds the AI key and call it from `reply()`. The key must never be placed in these files.

## The video
`video/ecco-video.mp4` is 640 x 360, so it is shown at its own size on the first page and not stretched.
For sharper video on large screens, replace it with a higher-resolution file of the same name.

## Step 2 additions (3D, backend, sustainability ring)
- `js/truss.js` + Three.js (from a CDN, needs internet): on the home page, a 3D timber roof truss that assembles itself. Drag to rotate. It is a concept model, not a specific project.
- Sustainability page: animated four-commitments ring.
- `server.js` (Node.js, no installs): run `node server.js`, open http://localhost:3000. The quotation form still opens WhatsApp or email, and also saves each request to `data/enquiries.json` on your computer or server.
- Live Server still works for design work; saving requests only works through `node server.js`.
- Still to do: client accounts and login, email alerts for new requests, deployment on a host that runs Node.js, React only if a cost estimator or client dashboard needs it.
- Home page (step 3): full-width video hero first (with pause button), then four picture blocks with green subtitles and information ("See how we work").


## Homepage redesign (four supplied photographs)
- The homepage opens with the existing company video, followed immediately by exactly four supplied photographs in their upload order.
- Each photo is presented as a wide feature panel with a fading green overlay and a visible READ MORE link.
- Selecting a photo opens its full information panel, with green subheadings.
- The four homepage images are `home-story-management.jpg`, `home-story-construction.jpg`, `home-story-carpentry.jpg` and `home-story-supervision.jpg`.
- The mobile MENU button is red.
