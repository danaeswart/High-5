# Rumble alien art

Drop any number of alien character images in here — no code changes
needed. Every file is picked up automatically via `import.meta.glob` in
[rumbleAvatars.js](../../../data/rumbleAvatars.js), and the Rumble Screen
randomly picks one to show each time it's triggered (or rerolled).

- Any filename works (e.g. `the-broker.png`, `the-mechanic.png`).
- `.png`, `.jpg`, `.jpeg`, and `.webp` are all supported.
- Until at least one image is added here, the Rumble Screen falls back to
  a plain placeholder box so the layout stays intact.