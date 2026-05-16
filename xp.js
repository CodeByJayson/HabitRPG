function getXPForNextLevel(level) {
  return Math.floor(100 * Math.pow(level, 1.5));
}

function getXPMultiplier(state) {
  let multiplier = 1;

  for (const buff of state.buffs) {
    if (buff.type === "xp") {
      multiplier *= buff.value;
    }
  }

  return multiplier;
}

function addXP(amount) {
  const state = getState();

  const multiplier = getXPMultiplier(state);
  const finalXP = Math.floor(amount * multiplier);

  state.xp += finalXP;

  // Coins als Nebenbelohnung
  state.coins += Math.floor(finalXP * 0.2);

  let leveledUp = false;

  while (state.xp >= getXPForNextLevel(state.level)) {
    state.xp -= getXPForNextLevel(state.level);
    state.level += 1;
    leveledUp = true;
  }

  saveState(state);
  updateUI(state);

  if (leveledUp) {
    console.log("LEVEL UP! 🎉");
  }
}
