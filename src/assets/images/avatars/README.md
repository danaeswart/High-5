# Avatar art

Drop each premade avatar's artwork here, named to match its id in
[avatarPool.js](../../../data/avatarPool.js):

- `laudette.png` — Laudette, The Broker
- `tsungai.png` — Tsungai, The Mechanic
- `zara.png` — Zara, The Smuggler
- `kimberly.png` — Kimberly, The Scientist

`.jpg`/`.jpeg`/`.webp` also work. Files are picked up automatically via
`import.meta.glob` in `avatarPool.js` — no code changes needed. Until an
image is added for an avatar, `AvatarThumbnail` renders a plain placeholder
square so the layout stays intact.
