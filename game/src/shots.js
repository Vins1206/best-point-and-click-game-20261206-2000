// shots.js — screenshot states for the maker's own screenshots (?shot=1..4).
// Each state is one the game reaches by playing; the parameter only skips the
// walk there, so every screenshot is a real render of the game's own code.

import { bramLines } from "./dialogue.js";

export function shotState(number) {
  switch (number) {
    case 1:
      // Cover: lantern and oil in hand, Bram's warning on screen.
      return {
        state: { hasLantern: true, hasOil: true, lanternOiled: false, beaconLit: false, metBram: true, lookedTelescope: false, won: false },
        maraX: 470,
        dialogue: bramLines({ hasLantern: true, hasOil: true, lanternOiled: false, beaconLit: false, metBram: true, lookedTelescope: false, won: false }).slice(0, 1),
        highlight: "bram",
        toast: null,
      };
    case 2:
      // Bram remembers: the lantern is already oiled.
      return {
        state: { hasLantern: true, hasOil: true, lanternOiled: true, beaconLit: false, metBram: true, lookedTelescope: true, won: false },
        maraX: 500,
        dialogue: bramLines({ hasLantern: true, hasOil: true, lanternOiled: true, beaconLit: false, metBram: true, lookedTelescope: true, won: false }).slice(0, 1),
        highlight: "bram",
        toast: null,
      };
    case 3:
      // The oiled lantern at the lighthouse door, ready to light the lamp.
      return {
        state: { hasLantern: true, hasOil: true, lanternOiled: true, beaconLit: false, metBram: true, lookedTelescope: true, won: false },
        maraX: 930,
        dialogue: null,
        highlight: "door",
        toast: "The oiled lantern is ready — carry its flame to the lighthouse door.",
      };
    case 4:
      // Finale: the beacon burns, the fleet turns away, the ending on screen.
      return {
        state: { hasLantern: true, hasOil: true, lanternOiled: true, beaconLit: true, metBram: true, lookedTelescope: true, won: true },
        maraX: 900,
        dialogue: null,
        highlight: null,
        toast: null,
      };
    default:
      return null;
  }
}
