/**
 * Alien avatar art for the Rumble Screen.
 *
 * Drop any number of image files into src/assets/images/rumble-aliens/
 * (see the README in that folder) and they're picked up automatically
 * below — no code changes needed. RumbleScreenPage picks one at random
 * every time the screen is shown or the GM rolls a new alert.
 */

const rumbleAlienImages = import.meta.glob("../assets/images/rumble-aliens/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

export const rumbleAvatars = Object.values(rumbleAlienImages);