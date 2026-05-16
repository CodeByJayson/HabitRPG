const STATE = {
  xp: 0,
  level: 0,
  coins: 245,

  habits: [
    {
      id: 1,
      name: "Lesen",
      xp: 10,
      streak: 5,
      doneToday: false
    }
  ],

  todos: [
    {
      id: 1,
      title: "Mathe Hausaufgaben",
      xp: 15,
      done: false
    }
  ]
};


function getTodayString() {
  const today = new Date();
  return today.toISOString().split("T")[0]; // z.B. 2026-05-12
}



function handleDailyReset() {
  const state = getState();
  const today = getTodayString();

  // erster Start
  if (!state.lastLogin) {
    state.lastLogin = today;
    saveState(state);
    return;
  }

  // wenn gleicher Tag → nichts tun
  if (state.lastLogin === today) return;

  // 🧨 NEUER TAG → RESET LOGIK
  console.log("🌅 Daily Reset triggered!");

  state.lastLogin = today;

  // optional: hier kommen später Streak-Regeln
  state.streakDays = 0; // oder später clever berechnen

  // optional: daily buffs prüfen
  state.buffs = [];

  saveState(state);
  updateUI(state);
}