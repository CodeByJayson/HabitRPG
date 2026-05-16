const STORAGE_KEY = "habitRPG_state";

function getState() {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    return {
  xp: 0,
  level: 1,
  coins: 0,
  state: null,
  streakDays: 0,
  buffs: [],
  lastLogin: null
};
  }

  return JSON.parse(data);
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}