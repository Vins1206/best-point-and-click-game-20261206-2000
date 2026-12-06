// dialogue.js — what people say. Bram remembers what Mara has done: his lines
// change at every milestone, so talking to him twice is never the same talk.
// One job: the words, and the memory behind them.

export function bramLines(state) {
  if (state.beaconLit) {
    return [
      { speaker: "Old Bram", line: "Look at her burn, Mara. Forty years I climbed those stairs — and you lit her on your first night." },
      { speaker: "Mara", line: "The fleet is turning away. Greyhook will see morning after all." },
      { speaker: "Old Bram", line: "Then the light is yours now, apprentice. I am only the man who holds the door." },
    ];
  }
  if (state.lanternOiled) {
    return [
      { speaker: "Old Bram", line: "You oiled it already? Quicker than I was at your age — and I was quick." },
      { speaker: "Mara", line: "The wick drinks it like it's thirsty. One flame and the lamp room will take it." },
      { speaker: "Old Bram", line: "Then carry it to the lighthouse door, steady as you go. The dark wants that light, child. Don't give it the chance." },
    ];
  }
  if (state.hasLantern && state.hasOil) {
    return [
      { speaker: "Old Bram", line: "Lantern in one hand, oil in the other. You've got the whole job in your satchel now." },
      { speaker: "Mara", line: "Oil the lantern, then the door? That seems too simple for a night like this." },
      { speaker: "Old Bram", line: "Simple is the point. The sea doesn't care for clever. It cares for light." },
    ];
  }
  if (state.hasLantern) {
    return [
      { speaker: "Old Bram", line: "There's the lantern. Good. It still needs oil — a dry wick is just a cold promise." },
      { speaker: "Mara", line: "The can by the cottage door?" },
      { speaker: "Old Bram", line: "The very one. Mind the spout; your mother mopped that floor twice a week and I still hear about it." },
    ];
  }
  if (state.hasOil) {
    return [
      { speaker: "Old Bram", line: "Oil without a lantern is just a puddle waiting for a scolding." },
      { speaker: "Mara", line: "The lantern is still on its hook, isn't it." },
      { speaker: "Old Bram", line: "On the porch, where it's hung for thirty years. Take it, child — it's yours to carry tonight." },
    ];
  }
  if (state.metBram) {
    return [
      { speaker: "Old Bram", line: "Still here? The fleet won't wait for a second telling, Mara." },
      { speaker: "Mara", line: "The lantern on the porch, oil by the door. Then the lighthouse." },
      { speaker: "Old Bram", line: "That's the whole of it. Go on — the rocks are counting on you." },
    ];
  }
  return [
    { speaker: "Old Bram", line: "The beacon's out, Mara. Fog's coming in thick, and three ships are feeling for the rocks even as we speak." },
    { speaker: "Mara", line: "Then we light it. What do I need?" },
    { speaker: "Old Bram", line: "The brass lantern from the porch hook, and oil for its wick — the can by the cottage door. Oil it, then carry the flame to the lighthouse door." },
  ];
}

export function telescopeLines(state) {
  if (state.beaconLit) {
    return [
      { speaker: "Mara", line: "Through the glass: three ships, sails turning, running for open water. They saw the light in time." },
    ];
  }
  return [
    { speaker: "Mara", line: "Through the glass: three dark hulls in the fog, creeping toward the rocks. No lights of their own. They are steering by memory — and memory runs out." },
    { speaker: "Mara", line: "If the beacon stays dark, the rocks will find them first." },
  ];
}

export function windowLines() {
  return [
    { speaker: "Mara", line: "Through the cottage window: Bram's kettle, two chipped mugs, and a chart of the cove pinned over the fire. Someone has circled the rocks in red, twice." },
  ];
}

export function doorLines(state) {
  if (state.beaconLit) {
    return [{ speaker: "Mara", line: "The lamp room hums above me. The door can wait — the light is doing the work now." }];
  }
  if (state.lanternOiled) {
    return [{ speaker: "Mara", line: "The door is heavy, but the oiled lantern is heavier with promise. Time to carry the flame inside." }];
  }
  return [
    { speaker: "Mara", line: "Locked, and the key is Bram's — but the lamp room doesn't need a key. It needs a lit lantern carried to its wick." },
  ];
}
