// puzzles.js — the puzzle state machine: taking things, combining oil with the
// lantern, carrying the flame to the lighthouse door, and winning.
// Puzzles are solved from the story, never by combining everything with
// everything: each wrong pairing answers with a story line, not silence.

export function freshPuzzleState() {
  return {
    hasLantern: false,
    hasOil: false,
    lanternOiled: false,
    beaconLit: false,
    metBram: false,
    lookedTelescope: false,
    won: false,
  };
}

// Use an inventory object on a hotspot. Returns the outcome for main.js to
// show: a dialogue, a toast line, a sound, or a state change.
export function useItemOnHotspot(state, itemId, hotspotId) {
  if (state.won) return { toast: "The beacon is lit. The night is won." };
  if (itemId === "oilcan" && hotspotId === "lantern") {
    return { toast: "The lantern hangs on the porch — oil it in your satchel: click the oil can, then the lantern." };
  }
  if (itemId === "lantern" && hotspotId === "oilcan") {
    return { toast: "The oil can is already in your satchel. Click the oil can, then the lantern, to oil its wick." };
  }
  if ((itemId === "lantern" || itemId === "oiledLantern") && hotspotId === "bram") {
    return {
      dialogue: [{ speaker: "Old Bram", line: "Keep that flame steady, child. A lantern is a promise you carry in your hands." }],
      sound: "talk",
    };
  }
  if (itemId === "oilcan" && hotspotId === "bram") {
    return {
      dialogue: [{ speaker: "Old Bram", line: "Save the oil for the wick, Mara. I take my tea without it, thank you." }],
      sound: "talk",
    };
  }
  if (itemId === "oilcan" && hotspotId === "door") {
    return { toast: "Oil on a locked door only makes a slippery door. The lantern is what the lamp room wants.", sound: "denied" };
  }
  if (itemId === "lantern" && hotspotId === "door") {
    return { toast: "The wick is dry — the lamp room would swallow this flame in a breath. Oil it first.", sound: "denied" };
  }
  if (itemId === "oiledLantern" && hotspotId === "door") {
    state.beaconLit = true;
    state.won = true;
    return {
      toast: "The oiled lantern catches — and the great lamp wakes above you.",
      sound: "win",
      won: true,
    };
  }
  if (itemId === "oiledLantern" && hotspotId === "telescope") {
    return { toast: "No need for the glass now — the beacon itself is the thing to watch." };
  }
  if (hotspotId === "window") {
    return { toast: "The window wants looking, not oiling. Click it with empty hands." };
  }
  return { toast: "That does nothing here. The story wants something else.", sound: "denied" };
}

// Combine two inventory objects in the satchel (click one, then the other).
export function combineItems(state, firstId, secondId) {
  const pair = [firstId, secondId].sort().join("+");
  if (pair === "lantern+oilcan" && !state.lanternOiled) {
    state.lanternOiled = true;
    return {
      combined: true,
      toast: "You oil the lantern's wick. It drinks the oil and waits for a spark.",
      sound: "combine",
    };
  }
  return { combined: false, toast: "Those two don't belong together.", sound: "denied" };
}

// Use a hotspot with empty hands (after Mara walks there).
export function useHotspot(state, hotspotId) {
  switch (hotspotId) {
    case "lantern": {
      if (state.hasLantern) return { toast: "Already in your satchel." };
      state.hasLantern = true;
      return { toast: "Taken: the brass lantern. It is lighter than it looks, and heavier than it should be.", sound: "pickup" };
    }
    case "oilcan": {
      if (state.hasOil) return { toast: "Already in your satchel." };
      state.hasOil = true;
      return { toast: "Taken: the oil can. It sloshes, full to the brim.", sound: "pickup" };
    }
    case "bram": {
      state.metBram = true;
      return { dialogue: "bram", sound: "talk" };
    }
    case "telescope": {
      state.lookedTelescope = true;
      return { dialogue: "telescope", sound: "talk" };
    }
    case "window": {
      return { dialogue: "window", sound: "talk" };
    }
    case "door": {
      return { dialogue: "door", sound: "talk" };
    }
    default:
      return { toast: "Nothing happens." };
  }
}
