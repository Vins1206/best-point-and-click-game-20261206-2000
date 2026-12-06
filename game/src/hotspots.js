// hotspots.js — the clickable places in the scene: their shapes, their verbs,
// the pulsing glow that says "usable", and the hover label with its cursor.
// One job: knowing where the player can click, and saying so.

import { BRAM_SPOT, LIGHTHOUSE_DOOR, OIL_CAN_SPOT, PORCH_HOOK, TELESCOPE_SPOT } from "./scene.js";

export const HOTSPOTS = [
  {
    id: "lantern",
    label: "Brass lantern",
    verb: "Take",
    cursor: "pointer",
    x: PORCH_HOOK.x, y: PORCH_HOOK.y + 10, radius: 34,
    walkTo: 400,
    available: (state) => !state.hasLantern,
  },
  {
    id: "oilcan",
    label: "Oil can",
    verb: "Take",
    cursor: "pointer",
    x: OIL_CAN_SPOT.x, y: OIL_CAN_SPOT.y - 6, radius: 30,
    walkTo: 330,
    available: (state) => !state.hasOil,
  },
  {
    id: "bram",
    label: "Old Bram, the keeper",
    verb: "Talk",
    cursor: "pointer",
    x: BRAM_SPOT.x, y: BRAM_SPOT.y - 44, radius: 52,
    walkTo: 500,
    available: () => true,
  },
  {
    id: "telescope",
    label: "Signal telescope",
    verb: "Look",
    cursor: "pointer",
    x: TELESCOPE_SPOT.x, y: TELESCOPE_SPOT.y - 10, radius: 36,
    walkTo: 800,
    available: () => true,
  },
  {
    id: "door",
    label: "Lighthouse door",
    verb: "Open",
    cursor: "pointer",
    x: LIGHTHOUSE_DOOR.x, y: LIGHTHOUSE_DOOR.y - 6, radius: 44,
    walkTo: 950,
    available: (state) => !state.beaconLit,
  },
  {
    id: "window",
    label: "Cottage window",
    verb: "Look",
    cursor: "pointer",
    x: 198, y: 544, radius: 34,
    walkTo: 250,
    available: () => true,
  },
];

export function visibleHotspots(state) {
  return HOTSPOTS.filter((spot) => spot.available(state));
}

export function hotspotAt(state, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const spot of visibleHotspots(state)) {
    const distance = Math.hypot(x - spot.x, y - spot.y);
    if (distance <= spot.radius && distance < bestDistance) {
      best = spot;
      bestDistance = distance;
    }
  }
  return best;
}

export function drawHotspotGlows(ctx, state, time, highlightedId) {
  for (const spot of visibleHotspots(state)) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 0.003 + spot.x);
    const isHighlighted = spot.id === highlightedId;
    const radius = spot.radius * (0.55 + pulse * 0.12) + (isHighlighted ? 8 : 0);
    ctx.strokeStyle = isHighlighted
      ? "rgba(255,217,122,0.95)"
      : `rgba(255,217,122,${0.35 + pulse * 0.3})`;
    ctx.lineWidth = isHighlighted ? 3 : 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // A small diamond marker at the hotspot's heart.
    ctx.fillStyle = isHighlighted ? "#ffd97a" : "rgba(255,217,122,0.8)";
    ctx.beginPath();
    ctx.moveTo(spot.x, spot.y - 7);
    ctx.lineTo(spot.x + 6, spot.y);
    ctx.lineTo(spot.x, spot.y + 7);
    ctx.lineTo(spot.x - 6, spot.y);
    ctx.closePath();
    ctx.fill();
  }
}
