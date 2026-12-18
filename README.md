# Bureau Normal

SvelteKit 2 / Svelte 5 implementation of the BAHN Figma design, using plain CSS.

## Run

```sh
npm install
npm run dev
```

`npm run check` checks Svelte and TypeScript. `npm run build` creates the production build.

## Pages

- `/`: full-screen featured project gallery with the main navigation, shown immediately on arrival.
- `/selection`: full-screen featured images with horizontal scroll snapping, arrow-key and pointer navigation.
- `/index`: white, uppercase, four-column project list with sortable headings and portrait, landscape, plan, or tall portrait previews on hover or keyboard focus. Escape dismisses the preview. On phones, tap a project to expand an image carousel: portrait uses three columns and an inline preview, while landscape keeps the status column and overlays the image. The arrows cycle its images; tapping the image opens the project.
- `/survol`: four-column photo gallery with the updated text navigation, narrow white gutters, and 12 square thumbnails using the supplied MDV staircase photograph and linking to its updated project viewer; two columns with 2px gutters in phone portrait, and four columns in phone landscape, with 20px outer margins and the first images at 70px from the top. Hovering or focusing a thumbnail replaces its image with the centered, underlined project name.
- `/projet/mdv`: updated project viewer, opening at the supplied portrait slide 06/10. Click either side or use arrow keys to navigate; swipe on touch screens. The project name and +/× toggle the details; Escape closes them. Landscape photographs, an axonometric drawing, and a 36px text slide follow. Slide and details state survive refresh through the URL. Other project routes share the updated viewer. Phone portrait and landscape use the supplied photo crops, 12px project details, SVG +/× controls, and a 22px text slide with orientation-specific copy.
- `/bureau`: studio description, portrait placeholder, contact links and the shared text wordmark footer.

## Design system

The shared `BrandWordmark.svelte` component implements the black, 12px Greed text logo from Figma `3727:1844`. Headers, the homepage, the selection view, and desktop/mobile footers all use this component. The older graphic logo and large illustrated footer branding are no longer rendered.

The homepage opens directly into the featured gallery. Images advance automatically until manual navigation, with autoplay disabled for reduced motion. Wheel gestures advance the images; horizontal swipes, side buttons, and left/right arrow keys also work. The Bureau Normal logo links to the homepage. `/selection` retains its independent, looping horizontal gallery.

`src/app.css` defines the shared CSS Grid: desktop 8 columns / 8px gutters / 20px margins; tablet 6 / 5px / 15px; mobile 4 / 4px / 16px. Desktop reference width is 1440px. Colors, typography and page spacing follow the Figma frames. Assets are local under `static/assets`; the supplied Greed variable trial font is under `static/fonts`.

The Figma design contains repeated sample project names, placeholder text, a portrait placeholder, and sample project details. These are retained deliberately. The MDV viewer uses the exact supplied image crops for slides 06–09 and the supplied sample copy for slide 10. Slides 01–05 reuse existing Grande-Allée photography because this revision supplies no designs for those slides. Edit `src/lib/mdvProject.ts` for that sample gallery and metadata. Replace the sample records in `src/lib/data.ts`, index records in `src/lib/indexProjects.ts`, and the page copy for production. The index previews for BLT, 979DB, 300ML, and 1165 HALL use the exact image crops exported from Figma; other index entries reuse existing placeholder imagery and detail galleries. The font is a trial file; use the appropriately licensed webfont for a public launch.

Reference nodes: index `3725:2268`, index portrait preview `3725:2275`, index landscape preview `3725:2287`, index plan preview `3725:2299`, index tall portrait preview `3725:2311`, overview layout `3725:2323` and hover `3725:2338`, overview photograph `3726:2284`, bureau `2973:566`, project portrait `3725:2353`, landscape and details `3725:2359`, `3725:2366`, drawing with/without details `3725:2373`, `3725:2380`, and text slide `3725:2386`.

Phone portrait reference nodes: index `3771:3337`, inline preview `3771:3352`, Survol `3771:3375`, photo and details `3771:3866`, `3771:3881`, portrait photograph `3771:3913`, and text `3771:3943`. Phone landscape: index `3796:1865`, preview `3796:1878`, Survol `3796:1896`, portrait photo `3796:1911`, landscape photo and details `3796:1921`, and text `3796:1941`. Reference viewport sizes are 402 × 870 and 870 × 402. The phone rules also cover landscape viewports up to 1023px wide and 599px high; larger screens retain their existing layouts.

Tablet reference nodes: homepage `3797:4446` (image `3797:4448`), `3797:4455`, and `3797:4464`; index `3797:4473`; expanded index preview `3797:4490`; Survol `3797:4740`; project photograph `3797:4829`. These 768 × 1024.5 designs use 20px margins, 12px navigation, four index columns with Index aligned to Statut, a centered 304 × 406 inline preview, and three 241px Survol columns with 2px gutters. The project cover is 542 × 723 with an 8px SVG details control. The homepage and selection gallery use the three supplied full-screen photographs, including white navigation over the timber image. Tablet rules apply from 600–1199px wide with at least 600px height, extending to 1366px on coarse-pointer devices. Phone and desktop rules remain separate. Tablet exports are stored under `static/assets/tablet-*`; the snowy project cover reuses the existing Figma export.
