// main.js — boots the game, runs the loop, and routes mouse and keyboard input.
// One job: the frame, the walk, and the wiring between the other modules.

import { paintScene, GROUND_Y } from "./scene.js";
import { drawBram, drawMara } from "./characters.js";
import { drawHotspotGlows, hotspotAt, visibleHotspots } from "./hotspots.js";
import { bramLines, doorLines, telescopeLines, windowLines } from "./dialogue.js";
import { inventoryList, renderInventory } from "./inventory.js";
import { combineItems, freshPuzzleState, useHotspot, useItemOnHotspot } from "./puzzles.js";
import { playCombine, playDenied, playPickup, playTalk, playWin, ensureAudio } from "./audio.js";
import { shotState } from "./shots.js";

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const label = document.getElementById("hotspot-label");
const dialogueBox = document.getElementById("dialogue");
const dialogueSpeaker = document.getElementById("dialogue-speaker");
const dialogueLine = document.getElementById("dialogue-line");
const toastBox = document.getElementById("toast");
const inventoryBar = document.getElementById("inventory");
const endingBox = document.getElementById("ending");
const titleCard = document.getElementById("title-card");

const WALK_SPEED = 3.4;
const state = freshPuzzleState();
const mara = { x: 300, targetX: null, walking: false, facing: 1 };
let selectedItem = null;
let highlightedId = null;
let highlightIndex = -1;
let pendingAction = null;
let dialogueQueue = [];
let dialogueIndex = 0;
let toastTimer = null;
let started = false;

const params = new URLSearchParams(window.location.search);
const shot = shotState(Number(params.get("shot") || 0));

function playSound(name) {
  if (name === "pickup") playPickup();
  else if (name === "talk") playTalk();
  else if (name === "combine") playCombine();
  else if (name === "denied") playDenied();
  else if (name === "win") playWin();
}

function showToast(text) {
  toastBox.textContent = text;
  toastBox.classList.remove("hidden");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastBox.classList.add("hidden"), 4200);
}

function showDialogue(lines) {
  dialogueQueue = lines;
  dialogueIndex = 0;
  renderDialogueLine();
  dialogueBox.classList.remove("hidden");
}

function renderDialogueLine() {
  const current = dialogueQueue[dialogueIndex];
  dialogueSpeaker.textContent = current.speaker;
  dialogueLine.textContent = current.line;
}

function advanceDialogue() {
  dialogueIndex += 1;
  if (dialogueIndex >= dialogueQueue.length) {
    dialogueBox.classList.add("hidden");
    dialogueQueue = [];
  } else {
    renderDialogueLine();
  }
}

function closeDialogue() {
  dialogueBox.classList.add("hidden");
  dialogueQueue = [];
}

function dialogueLinesFor(kind) {
  if (kind === "bram") return bramLines(state);
  if (kind === "telescope") return telescopeLines(state);
  if (kind === "window") return windowLines();
  if (kind === "door") return doorLines(state);
  return [{ speaker: "Mara", line: "Nothing to say here." }];
}

function refreshInventory() {
  renderInventory(state, selectedItem, (itemId) => {
    ensureAudio();
    if (selectedItem && selectedItem !== itemId) {
      const result = combineItems(state, selectedItem, itemId);
      selectedItem = null;
      showToast(result.toast);
      if (result.sound) playSound(result.sound);
      refreshInventory();
      return;
    }
    selectedItem = selectedItem === itemId ? null : itemId;
    refreshInventory();
  });
  // A selected object that no longer exists (it was combined away) clears.
  if (selectedItem && !inventoryList(state).some((item) => item.id === selectedItem)) {
    selectedItem = null;
    renderInventory(state, null, () => {});
    refreshInventory();
  }
}

function applyOutcome(outcome) {
  if (!outcome) return;
  if (outcome.dialogue) {
    const lines = typeof outcome.dialogue === "string" ? dialogueLinesFor(outcome.dialogue) : outcome.dialogue;
    showDialogue(lines);
  }
  if (outcome.toast) showToast(outcome.toast);
  if (outcome.sound) playSound(outcome.sound);
  if (outcome.won) {
    setTimeout(() => endingBox.classList.remove("hidden"), 900);
  }
  refreshInventory();
}

function activateHotspot(spot) {
  if (selectedItem) {
    const itemId = selectedItem;
    selectedItem = null;
    refreshInventory();
    applyOutcome(useItemOnHotspot(state, itemId, spot.id));
    return;
  }
  applyOutcome(useHotspot(state, spot.id));
}

function walkToSpotAnd(spot, action) {
  mara.targetX = spot.walkTo;
  mara.facing = spot.walkTo >= mara.x ? 1 : -1;
  mara.walking = true;
  pendingAction = { spot, action };
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

canvas.addEventListener("mousemove", (event) => {
  if (!started) return;
  const point = canvasPoint(event);
  const spot = hotspotAt(state, point.x, point.y);
  highlightedId = spot ? spot.id : null;
  if (spot) {
    label.textContent = `${spot.verb} — ${spot.label}`;
    label.style.left = `${spot.x}px`;
    label.style.top = `${spot.y}px`;
    label.classList.remove("hidden");
    canvas.style.cursor = spot.cursor;
  } else {
    label.classList.add("hidden");
    canvas.style.cursor = "default";
  }
});

canvas.addEventListener("mouseleave", () => {
  label.classList.add("hidden");
  highlightedId = null;
});

canvas.addEventListener("click", (event) => {
  if (!started) return;
  ensureAudio();
  if (dialogueQueue.length > 0) {
    advanceDialogue();
    return;
  }
  const point = canvasPoint(event);
  const spot = hotspotAt(state, point.x, point.y);
  if (!spot) {
    // Clicking open ground: Mara walks there, no puzzle action.
    mara.targetX = Math.max(120, Math.min(1180, point.x));
    mara.facing = mara.targetX >= mara.x ? 1 : -1;
    mara.walking = true;
    pendingAction = null;
    return;
  }
  walkToSpotAnd(spot, () => activateHotspot(spot));
});

dialogueBox.addEventListener("click", () => advanceDialogue());

document.addEventListener("keydown", (event) => {
  if (!started) return;
  if (event.key === "Escape") {
    closeDialogue();
    selectedItem = null;
    refreshInventory();
    return;
  }
  if (event.key === "r" || event.key === "R") {
    if (state.won) restartGame();
    return;
  }
  if (dialogueQueue.length > 0) {
    if (event.key === "Enter" || event.key === " ") advanceDialogue();
    return;
  }
  if (event.key === "Tab") {
    event.preventDefault();
    const spots = visibleHotspots(state);
    if (spots.length === 0) return;
    highlightIndex = (highlightIndex + (event.shiftKey ? -1 : 1) + spots.length) % spots.length;
    const spot = spots[highlightIndex];
    highlightedId = spot.id;
    label.textContent = `${spot.verb} — ${spot.label}`;
    label.style.left = `${spot.x}px`;
    label.style.top = `${spot.y}px`;
    label.classList.remove("hidden");
    return;
  }
  if (event.key === "Enter" && highlightedId) {
    const spot = visibleHotspots(state).find((candidate) => candidate.id === highlightedId);
    if (spot) walkToSpotAnd(spot, () => activateHotspot(spot));
    return;
  }
  if (event.key === "i" || event.key === "I") {
    inventoryBar.classList.toggle("hidden");
    return;
  }
  if (event.key === "1" || event.key === "2") {
    const items = inventoryList(state);
    const index = Number(event.key) - 1;
    if (items[index]) {
      selectedItem = selectedItem === items[index].id ? null : items[index].id;
      refreshInventory();
    }
  }
});

function restartGame() {
  Object.assign(state, freshPuzzleState());
  mara.x = 300;
  mara.targetX = null;
  mara.walking = false;
  selectedItem = null;
  pendingAction = null;
  closeDialogue();
  endingBox.classList.add("hidden");
  refreshInventory();
}

function frame(time) {
  // Mara walks toward her target, then the queued action fires at once:
  // walking and using answer together, never one waiting on the other.
  if (mara.walking && mara.targetX !== null) {
    const distance = mara.targetX - mara.x;
    if (Math.abs(distance) <= WALK_SPEED) {
      mara.x = mara.targetX;
      mara.walking = false;
      mara.targetX = null;
      if (pendingAction) {
        const action = pendingAction.action;
        pendingAction = null;
        action();
      }
    } else {
      mara.x += Math.sign(distance) * WALK_SPEED;
    }
  }
  paintScene(ctx, state, time);
  drawHotspotGlows(ctx, state, time, highlightedId);
  drawBram(ctx, 560, GROUND_Y, time);
  drawMara(ctx, mara.x, GROUND_Y, mara.walking, mara.facing, time);
  requestAnimationFrame(frame);
}

function beginGame() {
  started = true;
  titleCard.classList.add("hidden");
  ensureAudio();
  refreshInventory();
  requestAnimationFrame(frame);
}

document.getElementById("begin-button").addEventListener("click", beginGame);

if (shot) {
  Object.assign(state, shot.state);
  mara.x = shot.maraX;
  highlightedId = shot.highlight;
  started = true;
  titleCard.classList.add("hidden");
  refreshInventory();
  if (shot.dialogue) showDialogue(shot.dialogue);
  if (shot.toast) showToast(shot.toast);
  if (state.won) endingBox.classList.remove("hidden");
  requestAnimationFrame(frame);
} else {
  refreshInventory();
  requestAnimationFrame(frame);
}
