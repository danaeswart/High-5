# High-5 — Mothership Control (GM Dashboard)

A React + Vite dashboard for a Game Master (GM) to run a live tabletop-style
game. Players are represented by pre-made "abduction subject" avatars
(Laudette, Tsungai, Zara, Kimberly). During a session the GM seats avatars
into player slots, then tracks how many cows of each colour (Yellow/Common,
Orange/Uncommon, Blue/Rare, Gold/Legendary) each player has collected and
what Tier (1–3) they're on. Everything the GM does is saved to the
browser's `localStorage` — there is no backend/server/database.

## Running the app

Requirements: Node.js (18+) and npm.

```bash
npm install     # first time only
npm run dev     # start the Vite dev server (http://localhost:5173, or 5174 if 5173 is busy)
```

Other scripts:

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint       # run oxlint
```

The dashboard is the only screen right now (`src/App.jsx` renders
`DashboardPage` directly — there's no router yet).

## How the game works

- There are a fixed number of **player slots** on the dashboard (one per
  pre-made avatar — currently 4: Laudette, Tsungai, Zara, Kimberly).
- An empty slot shows an **"add player"** card. Clicking it opens a picker
  listing whichever avatars aren't already seated; confirming seats that
  avatar in the slot, starting at **Tier 1 with 0 cows** of every colour.
- A filled slot shows a **SubjectCard** (avatar, tier badge, cow counts,
  clearance progress). Clicking it opens the **player profile modal**,
  where the GM can:
  - bump each cow colour up/down with +/- buttons
  - change the player's Tier (1, 2, or 3) from a dropdown
  - "End Game" for that player, which clears the slot and returns the
    avatar to the picker's available list
- The win condition (a player having "enough cows to pay") isn't enforced
  in code yet — the GM currently judges that manually from the cow counts
  shown on each card/profile.

## Where the data is stored (no backend/database)

Everything lives in the browser's `localStorage` — inspect it via DevTools
→ Application → Local Storage → `http://localhost:5173`.

| Key | Managed by | Contains |
|---|---|---|
| `high5-game-roster-v1` | [`src/hooks/usePlayerInventory.js`](src/hooks/usePlayerInventory.js) | Which avatar is in each slot, plus each seated avatar's `{ tier, cows: { common, uncommon, rare, legendary } }` |

`usePlayerInventory` is the app's "database layer": it reads/writes that
one JSON blob on every change (add player, adjust a cow count, change
tier, end game) via a `useEffect`, so a page refresh doesn't lose progress.
There's no seeding of fake numbers — every new player always starts at
Tier 1 / 0 cows.

The **static roster of pre-made avatars** (id, name, role, and artwork) is
NOT stored in localStorage — it's fixed, hardcoded data in
[`src/data/avatarPool.js`](src/data/avatarPool.js), along with shared game
constants:

- `cowRarities` — the 4 cow colours, their labels, and total pool size
- `TIERS` — `[1, 2, 3]`
- `CLEARANCE_TARGET` — cows needed to be "ready to escape" (currently 10)
- `NUM_PLAYER_SLOTS` — how many player slots exist (derived from the
  avatar list's length)

Avatar artwork: drop an image named to match the avatar's `id` (e.g.
`laudette.png`) into
[`src/assets/images/avatars/`](src/assets/images/avatars) — it's picked up
automatically via `import.meta.glob`, no code changes needed. See the
README in that folder for details. Until an image exists, avatars render
as a plain placeholder square (`AvatarThumbnail`).

**If you outgrow localStorage** (e.g. you need multiple devices/screens to
see the same live game, or you want history that survives clearing browser
data), the options — roughly in order of effort — are:
1. Export/import a JSON save file (manual, still no backend).
2. IndexedDB (still browser-only, but handles more data).
3. A small hosted backend + real database (e.g. Firebase/Supabase, or a
   simple Node API) if you need real multi-device sync.

## Project structure

```
src/
  assets/
    icons/            inline SVG icon components (barrel: icons/index.js)
    images/avatars/    drop avatar artwork here (see that folder's README)
  components/
    common/            generic, reusable UI primitives (Button, Panel, Badge,
                        SelectField, ProgressBar, StatItem, IconButton, ...)
    dashboard/         domain-specific pieces used to build the dashboard
                        (SubjectCard, PlayerProfileModal, AddPlayerModal, ...)
    layout/            page chrome (DashboardLayout, NavigationRail)
  data/
    avatarPool.js       static avatar roster + game constants (see above)
    dashboardMockData.js static UI copy/mock data not yet backed by real
                        state (mission status banner text, departure timer,
                        tower rumble, system log entries)
  hooks/
    usePlayerInventory.js  the localStorage-backed "database" (see above)
  pages/
    DashboardPage/      composes all the dashboard panels together
  styles/
    variables.css       design tokens (colors, spacing, radii, shadows) —
                        change these first before hand-picking colors
    reset.css, global.css
  App.jsx               currently just renders <DashboardPage />
  main.jsx              Vite/React entry point
```

Every component lives in its own folder with 3 files:
`ComponentName.jsx`, `ComponentName.css`, and `index.js` (a one-line
barrel: `export { default } from "./ComponentName.jsx";`). Each domain
folder (`components/common`, `components/dashboard`, `components/layout`)
also has its own `index.js` that re-exports everything in it, so other
files import like:

```js
import { Button, Panel, SelectField } from "../../components/common";
import { SubjectCard, PlayerProfileModal } from "../../components/dashboard";
```

## Adding a new screen (for contributors)

There's no router installed yet, so "screens" today just means new page
components composed from shared pieces. Suggested steps:

1. **Create the page folder.** Under `src/pages/`, make e.g.
   `src/pages/SubjectProfilePage/` with `SubjectProfilePage.jsx`,
   `SubjectProfilePage.css`, and `index.js` (same 3-file pattern as
   everything else).
2. **Reuse `DashboardLayout`** for the nav rail + main/sidebar shell if the
   new screen should look consistent with the dashboard — pass your
   content as `mainContent`/`sidebarContent` props. Check
   [`src/components/layout/DashboardLayout`](src/components/layout/DashboardLayout)
   for the exact props.
3. **Reuse existing `common` components** (`Panel`, `Button`, `Badge`,
   `SelectField`, `ProgressBar`, etc.) before building new ones — check
   [`src/components/common`](src/components/common) first. Only add a new
   shared primitive there if nothing existing fits.
4. **Build any screen-specific UI** as its own component(s) under
   `src/components/dashboard/` (or a new domain folder if it's not really
   "dashboard" content), following the same folder pattern, and export it
   from that folder's `index.js` barrel.
5. **Read/write state via a hook**, not ad-hoc `localStorage` calls in
   components. If the new screen needs its own persisted data, add a new
   `useXyz.js` hook in `src/hooks/` (own storage key, e.g.
   `high5-<feature>-v1`) that mirrors the pattern in
   `usePlayerInventory.js`: load from localStorage in `useState`'s
   initializer, write it back in a `useEffect`, and expose plain data +
   action functions (not the raw setter) to components.
6. **Wire up navigation.** Since there's no router yet, either:
   - add simple local state in `App.jsx` to switch between page
     components (quick, fine for a few screens), or
   - install `react-router-dom` if the app is going to have several
     screens with real URLs/back-button support (recommended once you
     have 3+ screens).
   `NavigationRail` already renders Dashboard/Subjects/Rulebook nav
   buttons — check
   [`src/components/layout/NavigationRail`](src/components/layout/NavigationRail)
   for its `activeSection`/`onNavigate` props, since a new screen likely
   needs a new nav destination there too.
7. **Follow the design tokens.** Use the CSS custom properties in
   [`src/styles/variables.css`](src/styles/variables.css) (colors,
   spacing, radii, font sizes) instead of hardcoding new values, so new
   screens stay visually consistent with the rest of the app.
8. **Verify** with `npm run dev` and `npm run lint` before committing.

