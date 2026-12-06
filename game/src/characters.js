// characters.js — Mara the apprentice and Old Bram the keeper, drawn in code.
// Both read by silhouette: Mara's red cloak and hood, Bram's blue coat and
// grey beard. Mara walks; Bram stands by the path and watches the sea.

export function drawMara(ctx, x, y, walking, facing, time) {
  const step = walking ? Math.sin(time * 0.012) * 5 : 0;
  const bob = walking ? Math.abs(Math.sin(time * 0.012)) * 2 : Math.sin(time * 0.002) * 1.2;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(facing, 1);
  // Soft shadow on the ground.
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, bob + 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Boots.
  ctx.fillStyle = "#3a2a1a";
  ctx.fillRect(-12 + step, -12, 10, 12);
  ctx.fillRect(2 - step, -12, 10, 12);
  // Red cloak, flaring to the ground.
  ctx.fillStyle = "#a83c2e";
  ctx.beginPath();
  ctx.moveTo(-6, -58);
  ctx.lineTo(6, -58);
  ctx.lineTo(16, -10);
  ctx.lineTo(-16, -10);
  ctx.closePath();
  ctx.fill();
  // Cloak clasp and satchel strap.
  ctx.fillStyle = "#d8b25c";
  ctx.beginPath();
  ctx.arc(0, -52, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#5c3a1a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-8, -54);
  ctx.lineTo(10, -28);
  ctx.stroke();
  // Hooded head, face in warm shadow.
  ctx.fillStyle = "#8a2f24";
  ctx.beginPath();
  ctx.arc(0, -66, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e8c39a";
  ctx.beginPath();
  ctx.arc(3, -65, 8, 0, Math.PI * 2);
  ctx.fill();
  // One arm reaching forward as she walks.
  ctx.strokeStyle = "#a83c2e";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(4, -50);
  ctx.lineTo(14 + step * 0.5, -38);
  ctx.stroke();
  ctx.restore();
}

export function drawBram(ctx, x, y, time) {
  const sway = Math.sin(time * 0.0012) * 1.5;
  ctx.save();
  ctx.translate(x + sway, y);
  // Shadow.
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 28, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Blue keeper's coat.
  ctx.fillStyle = "#2e4a6b";
  ctx.beginPath();
  ctx.moveTo(-8, -72);
  ctx.lineTo(8, -72);
  ctx.lineTo(18, -12);
  ctx.lineTo(-18, -12);
  ctx.closePath();
  ctx.fill();
  // Brass buttons and belt.
  ctx.fillStyle = "#d8b25c";
  for (const by of [-58, -46, -34]) {
    ctx.beginPath();
    ctx.arc(0, by, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#3a2a1a";
  ctx.fillRect(-18, -26, 36, 6);
  // Grey beard over the coat front.
  ctx.fillStyle = "#cfc8bd";
  ctx.beginPath();
  ctx.moveTo(-10, -78);
  ctx.lineTo(10, -78);
  ctx.lineTo(6, -52);
  ctx.lineTo(-6, -52);
  ctx.closePath();
  ctx.fill();
  // Head, cap and weathered face.
  ctx.fillStyle = "#d8b08a";
  ctx.beginPath();
  ctx.arc(0, -82, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2e4a6b";
  ctx.beginPath();
  ctx.arc(0, -88, 13, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-13, -90, 26, 4);
  // His walking stick, planted in the path.
  ctx.strokeStyle = "#5c3a1a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(20, -58);
  ctx.lineTo(24, 0);
  ctx.stroke();
  // One hand resting on the stick.
  ctx.fillStyle = "#d8b08a";
  ctx.beginPath();
  ctx.arc(20, -56, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
