// inventory.js — Mara's satchel: the strip at the bottom of the screen, the
// objects in it, selecting one, and combining oil with the lantern.
// One job: what Mara carries, and what she can do with it.

import { drawOilCan } from "./scene.js";

export const ITEMS = {
  lantern: { id: "lantern", name: "Brass lantern", key: "1" },
  oilcan: { id: "oilcan", name: "Oil can", key: "2" },
  oiledLantern: { id: "oiledLantern", name: "Oiled lantern", key: "1" },
};

export function inventoryList(state) {
  const list = [];
  if (state.lanternOiled) {
    list.push(ITEMS.oiledLantern);
  } else {
    if (state.hasLantern) list.push(ITEMS.lantern);
    if (state.hasOil) list.push(ITEMS.oilcan);
  }
  return list;
}

export function drawItemIcon(canvas, itemId) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (itemId === "lantern" || itemId === "oiledLantern") {
    // Brass lantern, lit when oiled.
    if (itemId === "oiledLantern") {
      ctx.fillStyle = "rgba(255,205,110,0.4)";
      ctx.beginPath();
      ctx.arc(26, 28, 20, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#c9a227";
    ctx.fillRect(17, 14, 18, 26);
    ctx.beginPath();
    ctx.moveTo(17, 14);
    ctx.lineTo(26, 6);
    ctx.lineTo(35, 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = itemId === "oiledLantern" ? "#ffe9a8" : "#8a7a3a";
    ctx.fillRect(21, 20, 10, 12);
    ctx.fillStyle = "#c9a227";
    ctx.fillRect(15, 40, 22, 4);
  } else if (itemId === "oilcan") {
    drawOilCan(ctx, 26, 28, false);
  }
}

export function renderInventory(state, selectedId, onSelect) {
  const slots = document.getElementById("inventory-slots");
  slots.replaceChildren();
  const items = inventoryList(state);
  for (const item of items) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "inventory-slot" + (selectedId === item.id ? " selected" : "");
    button.title = `${item.name} — click to select, then click a hotspot to use it (key ${item.key})`;
    const icon = document.createElement("canvas");
    icon.width = 52;
    icon.height = 52;
    drawItemIcon(icon, item.id);
    button.appendChild(icon);
    button.addEventListener("click", () => onSelect(item.id));
    slots.appendChild(button);
  }
  for (let i = items.length; i < 2; i++) {
    const empty = document.createElement("div");
    empty.className = "inventory-slot empty";
    empty.title = "Empty satchel pocket";
    slots.appendChild(empty);
  }
}
