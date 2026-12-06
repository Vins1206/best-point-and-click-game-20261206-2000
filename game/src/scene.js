// scene.js — paints the Greyhook cove at dusk on the canvas: sky, sea, cliff,
// lighthouse, keeper's cottage, path and weather. One job: the painted scene.
// Everything is drawn in code; the game loads no image files at all.

export const GROUND_Y = 668;
export const LIGHTHOUSE = { x: 1015, baseY: 566, lampY: 168 };
export const COTTAGE = { x: 150, y: 470, w: 290, h: 150 };
export const PORCH_HOOK = { x: 408, y: 542 };
export const OIL_CAN_SPOT = { x: 322, y: 606 };
export const BRAM_SPOT = { x: 560, y: 640 };
export const TELESCOPE_SPOT = { x: 836, y: 596 };
export const LIGHTHOUSE_DOOR = { x: 997, y: 532 };

function skyGradient(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 460);
  sky.addColorStop(0, "#1b2340");
  sky.addColorStop(0.45, "#4a3a63");
  sky.addColorStop(0.75, "#a35c46");
  sky.addColorStop(1, "#e8a35c");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 460);
}

function drawStars(ctx) {
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  const stars = [
    [60, 60], [180, 40], [300, 90], [430, 50], [560, 80], [700, 44], [820, 70],
    [940, 46], [1120, 60], [1210, 110], [120, 140], [500, 130], [760, 120], [1080, 130],
  ];
  for (const [x, y] of stars) {
    ctx.beginPath();
    ctx.arc(x, y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawMoon(ctx) {
  // Low amber moon, half-hidden by a thin cloud wisp.
  ctx.fillStyle = "#f6d9a0";
  ctx.beginPath();
  ctx.arc(1050, 120, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(246,217,160,0.18)";
  ctx.beginPath();
  ctx.arc(1050, 120, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(74,58,99,0.85)";
  ctx.beginPath();
  ctx.ellipse(1096, 100, 40, 9, -0.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawClouds(ctx, time) {
  ctx.fillStyle = "rgba(58,44,80,0.75)";
  const drift = (time * 6) % 1400;
  const clouds = [
    [200 - drift * 0.2, 150, 150], [700 - drift * 0.2, 110, 190], [1100 - drift * 0.2, 180, 130],
  ];
  for (const [x, y, w] of clouds) {
    const cx = ((x % 1400) + 1400) % 1400 - 60;
    ctx.beginPath();
    ctx.ellipse(cx, y, w, 22, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 60, y + 8, w * 0.6, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSea(ctx, beaconLit) {
  const sea = ctx.createLinearGradient(0, 430, 0, 566);
  sea.addColorStop(0, "#c97e4e");
  sea.addColorStop(0.35, "#5e4a6b");
  sea.addColorStop(1, "#232c4a");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 430, 1280, 136);
  // Shimmer strokes on the water.
  ctx.strokeStyle = "rgba(255,205,140,0.35)";
  ctx.lineWidth = 2;
  const strokes = [[120, 452, 90], [420, 470, 130], [760, 448, 100], [1040, 478, 150], [300, 512, 110], [880, 516, 120], [620, 500, 80]];
  for (const [x, y, w] of strokes) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
  }
  // The fog fleet, far out: three dark hulls in the haze. They turn away
  // once the beacon burns — drawn bow-out when the light is lit.
  ctx.fillStyle = "rgba(24,26,44,0.85)";
  const fleet = beaconLit
    ? [[150, 470, 1], [330, 478, -1], [520, 468, 1]]
    : [[150, 470, 0], [330, 478, 0], [520, 468, 0]];
  for (const [x, y, turning] of fleet) {
    ctx.beginPath();
    ctx.moveTo(x - 46, y);
    ctx.lineTo(x + 46, y);
    ctx.lineTo(x + 34, y + 12);
    ctx.lineTo(x - 34, y + 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(x - 4 + turning * 8, y - 26, 5, 26);
    ctx.beginPath();
    ctx.moveTo(x - 4 + turning * 8, y - 26);
    ctx.lineTo(x + 26 + turning * 10, y - 12);
    ctx.lineTo(x - 4 + turning * 8, y - 12);
    ctx.closePath();
    ctx.fill();
  }
  // Fog bank hugging the water.
  ctx.fillStyle = "rgba(214,196,180,0.28)";
  ctx.beginPath();
  ctx.ellipse(640, 470, 620, 26, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawCliff(ctx) {
  const cliff = ctx.createLinearGradient(0, 540, 0, 800);
  cliff.addColorStop(0, "#4b3b2e");
  cliff.addColorStop(0.5, "#3a2d24");
  cliff.addColorStop(1, "#241b14");
  ctx.fillStyle = cliff;
  ctx.beginPath();
  ctx.moveTo(0, 566);
  ctx.quadraticCurveTo(320, 540, 640, 566);
  ctx.quadraticCurveTo(960, 592, 1280, 556);
  ctx.lineTo(1280, 800);
  ctx.lineTo(0, 800);
  ctx.closePath();
  ctx.fill();
  // Strata lines and rocks on the cliff face.
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(80, 620);
  ctx.quadraticCurveTo(400, 600, 700, 626);
  ctx.moveTo(700, 700);
  ctx.quadraticCurveTo(980, 680, 1240, 706);
  ctx.stroke();
  ctx.fillStyle = "#2e2318";
  const rocks = [[90, 700, 26], [210, 736, 18], [700, 730, 22], [1160, 720, 30], [60, 770, 34]];
  for (const [x, y, r] of rocks) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Grass tufts along the cliff top.
  ctx.strokeStyle = "#5c6b3a";
  ctx.lineWidth = 2;
  const tufts = [[140, 566], [260, 556], [470, 560], [660, 570], [900, 578], [1180, 562]];
  for (const [x, y] of tufts) {
    for (const dx of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y);
      ctx.lineTo(x + dx * 1.4, y - 14);
      ctx.stroke();
    }
  }
}

function drawLighthouse(ctx, beaconLit, time) {
  const { x, baseY, lampY } = LIGHTHOUSE;
  // Tower: white with two red bands, slightly tapered.
  ctx.fillStyle = "#e8ddc8";
  ctx.beginPath();
  ctx.moveTo(x - 52, baseY);
  ctx.lineTo(x - 34, lampY + 46);
  ctx.lineTo(x + 34, lampY + 46);
  ctx.lineTo(x + 52, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#a83c2e";
  ctx.fillRect(x - 46, baseY - 96, 92, 34);
  ctx.fillRect(x - 40, baseY - 196, 80, 30);
  // Gallery rail and lamp room.
  ctx.fillStyle = "#2b2b33";
  ctx.fillRect(x - 46, lampY + 34, 92, 10);
  ctx.fillStyle = beaconLit ? "#ffe9a8" : "#3c4a5e";
  ctx.beginPath();
  ctx.arc(x, lampY + 18, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2b2b33";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, lampY + 18, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#2b2b33";
  ctx.beginPath();
  ctx.moveTo(x - 30, lampY - 8);
  ctx.lineTo(x + 30, lampY - 8);
  ctx.lineTo(x, lampY - 34);
  ctx.closePath();
  ctx.fill();
  if (beaconLit) {
    // Warm halo around the lamp.
    const halo = ctx.createRadialGradient(x, lampY + 18, 10, x, lampY + 18, 130);
    halo.addColorStop(0, "rgba(255,225,140,0.85)");
    halo.addColorStop(1, "rgba(255,225,140,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, lampY + 18, 130, 0, Math.PI * 2);
    ctx.fill();
    // The beam sweeps slowly out to sea, to the left, where the fleet is.
    const sweep = Math.sin(time * 0.0004) * 0.28;
    ctx.save();
    ctx.translate(x, lampY + 18);
    ctx.rotate(sweep);
    const beam = ctx.createLinearGradient(0, 0, -760, 0);
    beam.addColorStop(0, "rgba(255,230,150,0.55)");
    beam.addColorStop(1, "rgba(255,230,150,0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(-760, -70);
    ctx.lineTo(-760, 70);
    ctx.lineTo(0, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // The door at the tower base, and its warm step-stone.
  ctx.fillStyle = "#3a2a1a";
  ctx.beginPath();
  ctx.arc(x - 18, baseY - 34, 26, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 44, baseY - 34, 52, 34);
  ctx.fillStyle = beaconLit ? "#ffd97a" : "#6b5a33";
  ctx.beginPath();
  ctx.arc(x - 6, baseY - 16, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawCottage(ctx, lanternTaken, oilTaken) {
  const { x, y, w, h } = COTTAGE;
  // Stone walls, slate roof, chimney with a smoke curl.
  ctx.fillStyle = "#8a7a5c";
  ctx.fillRect(x, y + 46, w, h - 46);
  ctx.strokeStyle = "rgba(0,0,0,0.3)";
  ctx.lineWidth = 2;
  for (const row of [y + 76, y + 106, y + 136]) {
    ctx.beginPath();
    ctx.moveTo(x, row);
    ctx.lineTo(x + w, row);
    ctx.stroke();
  }
  ctx.fillStyle = "#4a3a52";
  ctx.beginPath();
  ctx.moveTo(x - 16, y + 52);
  ctx.lineTo(x + w / 2, y - 6);
  ctx.lineTo(x + w + 16, y + 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#6b5a4a";
  ctx.fillRect(x + w - 52, y - 26, 26, 44);
  ctx.strokeStyle = "rgba(220,220,220,0.5)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + w - 39, y - 30);
  ctx.quadraticCurveTo(x + w - 20, y - 58, x + w - 44, y - 78);
  ctx.stroke();
  // Warm windows.
  ctx.fillStyle = "#ffca6a";
  ctx.fillRect(x + 26, y + 74, 44, 40);
  ctx.fillRect(x + 180, y + 74, 44, 40);
  ctx.strokeStyle = "#3a2a1a";
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 26, y + 74, 44, 40);
  ctx.strokeRect(x + 180, y + 74, 44, 40);
  ctx.beginPath();
  ctx.moveTo(x + 48, y + 74);
  ctx.lineTo(x + 48, y + 114);
  ctx.moveTo(x + 202, y + 74);
  ctx.lineTo(x + 202, y + 114);
  ctx.stroke();
  // Door, porch and the hanging lantern hook.
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(x + 118, y + 66, 54, 84);
  ctx.fillStyle = "#d8b25c";
  ctx.beginPath();
  ctx.arc(x + 164, y + 110, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#5c4630";
  ctx.fillRect(x + 100, y + 150, 220, 10);
  ctx.strokeStyle = "#2b2b33";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(PORCH_HOOK.x, PORCH_HOOK.y - 22);
  ctx.lineTo(PORCH_HOOK.x, PORCH_HOOK.y - 4);
  ctx.stroke();
  if (!lanternTaken) {
    // The brass lantern, still on its hook, glowing faintly.
    ctx.fillStyle = "rgba(255,205,110,0.25)";
    ctx.beginPath();
    ctx.arc(PORCH_HOOK.x, PORCH_HOOK.y + 8, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c9a227";
    ctx.fillRect(PORCH_HOOK.x - 9, PORCH_HOOK.y, 18, 22);
    ctx.beginPath();
    ctx.moveTo(PORCH_HOOK.x - 9, PORCH_HOOK.y);
    ctx.lineTo(PORCH_HOOK.x, PORCH_HOOK.y - 8);
    ctx.lineTo(PORCH_HOOK.x + 9, PORCH_HOOK.y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffe9a8";
    ctx.fillRect(PORCH_HOOK.x - 5, PORCH_HOOK.y + 6, 10, 10);
  }
  // The oil can by the door, when it is still there.
  if (!oilTaken) drawOilCan(ctx, OIL_CAN_SPOT.x, OIL_CAN_SPOT.y, true);
}

export function drawOilCan(ctx, x, y, small) {
  const s = small ? 1 : 1.4;
  ctx.fillStyle = "#7a7f8a";
  ctx.beginPath();
  ctx.ellipse(x, y, 16 * s, 12 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 14 * s, y - 14 * s, 28 * s, 14 * s);
  ctx.strokeStyle = "#4a4e58";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 12 * s, y - 8 * s);
  ctx.lineTo(x + 24 * s, y - 18 * s);
  ctx.stroke();
  ctx.fillStyle = "#c9a227";
  ctx.fillRect(x - 4 * s, y - 20 * s, 8 * s, 8 * s);
}

function drawTelescope(ctx) {
  const { x, y } = TELESCOPE_SPOT;
  ctx.strokeStyle = "#3a2a1a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 14, y + 34);
  ctx.lineTo(x, y);
  ctx.moveTo(x + 14, y + 34);
  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.strokeStyle = "#8a6d2f";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 12);
  ctx.lineTo(x + 30, y - 26);
  ctx.stroke();
  ctx.fillStyle = "#2b2b33";
  ctx.beginPath();
  ctx.arc(x + 32, y - 27, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawPath(ctx) {
  ctx.fillStyle = "#6b5a44";
  ctx.beginPath();
  ctx.moveTo(300, 640);
  ctx.quadraticCurveTo(560, 620, 760, 660);
  ctx.quadraticCurveTo(900, 690, 1010, 640);
  ctx.lineTo(1010, 668);
  ctx.quadraticCurveTo(880, 716, 720, 690);
  ctx.quadraticCurveTo(520, 660, 300, 672);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#8a7a5c";
  for (const [x, y] of [[380, 652], [520, 648], [660, 662], [800, 668], [920, 660]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, 12, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function paintScene(ctx, state, time) {
  skyGradient(ctx);
  drawStars(ctx);
  drawClouds(ctx, time);
  drawMoon(ctx);
  drawSea(ctx, state.beaconLit);
  drawCliff(ctx);
  drawPath(ctx);
  drawLighthouse(ctx, state.beaconLit, time);
  drawCottage(ctx, state.hasLantern, state.hasOil);
  drawTelescope(ctx);
}
