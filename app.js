function getTodayKey(date = new Date()) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const quotes = [
  "„Die meisten Menschen überschätzen, was sie an einem Tag schaffen können, und unterschätzen, was sie in einem Jahr verändern können.“",
  "„Du kannst Zeit verschwenden oder dein Leben gestalten – beides gleichzeitig geht nicht.“",
  "„Disziplin ist nur das, was du tust, wenn Motivation längst verschwunden ist.“",
  "„Wenn du heute nichts veränderst, sieht dein Leben morgen genauso aus wie gestern.“",
  "„Erfolg ist kein Glück. Es ist das Ergebnis von Entscheidungen, die du täglich triffst.“",
  "„Du bist nicht zu beschäftigt. Du hast nur andere Prioritäten.“",
  "„Die härteste Wahrheit: Niemand kommt, um dein Leben für dich zu verändern.“",
  "„Was du heute tust, entscheidet, wer du morgen bist.“",
  "„Zeit ist neutral – sie macht dich nicht besser. Du musst es selbst tun.“",
  "„Das größte Risiko ist, am Ende festzustellen, dass du nie wirklich angefangen hast.“",

  "“Your future is created by what you do today, not tomorrow.”",
  "“Don’t confuse movement with progress.”",
  "“The cost of procrastination is the life you could have lived.”",
  "“You will never always be motivated. You must learn to be disciplined.”",
  "“If it doesn’t challenge you, it won’t change you.”",
  "“One day or day one. You decide.”",
  "“Excuses make today easier, but tomorrow harder.”",
  "“Small daily improvements are the key to staggering long-term results.”",
  "“You are what you repeatedly do.”",
  "“Comfort is the enemy of progress.”",
  "“No one is coming to save you.”",
  "“The pain of discipline is far less than the pain of regret.”",
  "“Your life does not get better by chance, it gets better by change.”",
  "“Stop waiting for the perfect moment. Take the moment and make it perfect.”",
  "“What you tolerate today becomes your standard tomorrow.”",
  "“If you don’t prioritize your life, someone else will.”",
  "“The difference between who you are and who you want to be is what you do.”",
  "“Dreams don’t work unless you do.”",
  "“You don’t need more time, you need fewer distractions.”",
  "“A year from now you will wish you started today.”"
];

function setRandomQuote() {
  const quoteEl = document.getElementById("quote");

  if (!quoteEl) return;

  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteEl.textContent = quotes[randomIndex];
}

document.addEventListener("DOMContentLoaded", () => {
  const dateElement = document.getElementById("current-date");

  if (!dateElement) return;

  function updateDateTime() {
    const now = new Date();

    const date = now.toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });

    const time = now.toLocaleTimeString("de-DE", {
      hour: "2-digit",
      minute: "2-digit"
    });

    dateElement.textContent = `${date} • ${time}`;
  }

  updateDateTime(); // sofort setzen
  setInterval(updateDateTime, 1000); // jede Sekunde aktualisieren
});
document.addEventListener("DOMContentLoaded", () => {

  renderHabits();
  renderTodos();
  renderNogos();

  renderWeekOverview();
  renderHistory();
});



const STATS_KEY = "habitRPG_stats";

let stats = loadStats();

function loadStats() {

  const data =
    localStorage.getItem(STATS_KEY);

  return data
    ? JSON.parse(data)
    : {};
}

function saveStats() {

  localStorage.setItem(
    STATS_KEY,
    JSON.stringify(stats)
  );
}




function resetGame() {

  // STATE RESET
  localStorage.removeItem("habitRPG_state");

  // HABITS RESET
  localStorage.removeItem("habitRPG_habits");

  // TODOS RESET
  localStorage.removeItem("habitRPG_todos");

  // NOGOS RESET
localStorage.removeItem("habitRPG_nogos");

  // STATS RESET
  localStorage.removeItem("habitRPG_stats");

  // Arrays leeren
  habits = [];
  todos = [];
  nogos = [];
  stats = {};

  // UI neu rendern
  renderHabits();
  renderTodos();
  renderNogos();
  renderWeekOverview();
  renderHistory();

  // Default-State neu laden
  const state = getState();

  updateUI(state);

  console.log("🔄 Alles wurde zurückgesetzt");
}
document.addEventListener("DOMContentLoaded", () => {
  const resetBtn = document.querySelector(".reset-btn");

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const confirmReset = confirm("Willst du wirklich alles zurücksetzen?");

      if (confirmReset) {
        resetGame();
      }
    });
  }


  setRandomQuote();

  handleDailyReset();

  const state = getState();
  updateUI(state);
});


const HABITS_KEY = "habitRPG_habits";
const TODOS_KEY = "habitRPG_todos";

let habits = loadHabits();
let todos = loadTodos();


function loadHabits() {

  const data = localStorage.getItem(HABITS_KEY);

  return data ? JSON.parse(data) : [];
}
function loadTodos() {

  const data = localStorage.getItem(TODOS_KEY);

  return data ? JSON.parse(data) : [];
}
function saveHabits() {

  localStorage.setItem(
    HABITS_KEY,
    JSON.stringify(habits)
  );
}
function saveTodos() {

  localStorage.setItem(
    TODOS_KEY,
    JSON.stringify(todos)
  );
}


document.querySelector(".add-habit-btn").addEventListener("click", () => {
  document.getElementById("habit-popup").classList.remove("hidden");
});
document.querySelector(".add-todo-btn").addEventListener("click", () => {
  document.getElementById("todo-popup").classList.remove("hidden");
});

function closePopup() {
  document.getElementById("habit-popup").classList.add("hidden");
}
function closeTodoPopup() {
  document.getElementById("todo-popup").classList.add("hidden");
}


function createHabit() {

  const name =
    document.getElementById("habit-name").value;

  const difficulty =
    document.getElementById("habit-difficulty").value;

  const time =
    document.getElementById("habit-time").value;

  const xp = calculateXP(difficulty);

  const habit = {
    name,
    difficulty,
    xp,
    streak: 0,
    time,

    completedToday: false,
    lastCompleted: null
  };

  habits.push(habit);

  saveHabits();
  renderHabits();
  closePopup();
}
function createTodo() {

  const name =
    document.getElementById("todo-name").value;

  const difficulty =
    document.getElementById("todo-difficulty").value;

  const targetDate =
    document.getElementById("todo-date").value;

  const todo = {
    name,
    difficulty,
    xp: calculateXP(difficulty),
    targetDate
  };

  todos.push(todo);

  saveTodos();
  renderTodos();
  closeTodoPopup();
}


function renderHabits() {

  checkHabitReset();


  const today =
  new Date().toISOString().split("T")[0];

if (!stats[today]) {

  stats[today] = {
    completed: 0,
    total: habits.length,
    xp: 0
  };
}

stats[today].total = habits.length;

saveStats();

  const list =
    document.querySelector(".habit-list");

  list.innerHTML = "";

  const sortedHabits = [...habits].sort((a, b) => {
  // Keine Uhrzeit -> nach unten
  if (!a.time) return 1;
  if (!b.time) return -1;

  return a.time.localeCompare(b.time);
});

sortedHabits.forEach((h) => {

  const index = habits.indexOf(h);

    list.innerHTML += `

    <div class="habit-item">

      <div class="habit-main">

        <div class="habit-info">

          <div class="habit-name">
            ${h.name}
          </div>

          <div class="habit-meta">
            ⭐ XP: ${h.xp}
            | ⚙️ ${h.difficulty}
            ${h.time ? `| ⏰ ${h.time}` : ""}
          </div>

        </div>

        <div class="habit-actions">

          <button
            class="btn"
            onclick="openHabitSettings(${index})">

            ⚙️

          </button>

          <button
            class="btn danger"
            onclick="deleteHabit(${index})">

            🗑

          </button>

          <button
            class="btn success"
            onclick="completeHabit(${index})">

            ✔ Fertig

          </button>

        </div>

      </div>

      <div class="habit-streak
        ${h.completedToday ? "streak-done" : "streak-off"}">

        <div class="streak-number">
          ${h.streak}
        </div>

        <div class="streak-label">
          Streak
        </div>

      </div>

    </div>

    `;
  });
}
function openHabitSettings(index) {

  const habit = habits[index];

  const newName = prompt("Name ändern:", habit.name);
  if (newName) habit.name = newName;

  const newDifficulty = prompt(
    "Schwierigkeit: leicht / mittel / schwer",
    habit.difficulty
  );

  if (newDifficulty) {
    habit.difficulty = newDifficulty;
    habit.xp = calculateXP(newDifficulty); // 🔥 sofort korrekt
  }

  const newTime = prompt(
  "Uhrzeit:",
  habit.time || ""
);

habit.time = newTime;

  saveHabits();      // 🔥 WICHTIG: sofort speichern
  renderHabits();    // 🔥 sofort UI updaten
}
function deleteHabit(index) {

  habits.splice(index, 1);

  saveHabits();

  renderHabits();
}
function completeHabit(index) {
  const habit = habits[index];

  if (habit.completedToday) return; // 🔒 wichtig

  addXP(habit.xp);

  habit.streak += 1;
  habit.completedToday = true;
  habit.lastCompleted = getTodayKey();

  const today = getTodayKey();

  if (!stats[today]) {
    stats[today] = {
      completed: 0,
      total: habits.length,
      xp: 0
    };
  }

  stats[today].completed += 1;
  stats[today].xp += habit.xp;

  saveStats();
  saveHabits();
  renderHabits();
}
function checkHabitReset() {

  const today = getTodayKey();

  let changed = false;

  habits.forEach(habit => {

    if (!habit.lastCompleted) {

      habit.completedToday = false;
      return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayKey = getTodayKey(yesterday);

    // Streak reset wenn Tag verpasst
    if (
      habit.lastCompleted !== yesterdayKey &&
      habit.lastCompleted !== today
    ) {

      habit.streak = 0;
      changed = true;
    }

    // Neuer Tag
    if (habit.lastCompleted !== today) {

      if (habit.completedToday) {

        habit.completedToday = false;
        changed = true;
      }
    }
  });

  if (changed) {
    saveHabits();
  }
}


function renderTodos() {

  const list =
    document.querySelector(".todo-list");

  list.innerHTML = "";

  const sortedTodos = [...todos].sort((a, b) => {

  // Kein Datum -> nach unten
  if (!a.targetDate) return 1;
  if (!b.targetDate) return -1;

  return new Date(a.targetDate) - new Date(b.targetDate);
});

sortedTodos.forEach((todo) => {

  const index = todos.indexOf(todo);

    list.innerHTML += `

    <div class="todo-item">

      <div class="todo-text">

        <div class="todo-title">
          ${todo.name}
        </div>

        <div class="todo-meta">
  ${todo.targetDate
    ? `📅 ${todo.targetDate}`
    : "📌 Kein Datum"}

  • ⭐ ${todo.xp} XP
</div>

      </div>

      <div class="todo-actions">

        <button
          class="btn success done-btn"
          onclick="completeTodo(${index})">

          ✔ Fertig

        </button>

        <button
          class="btn small"
          onclick="openTodoSettings(${index})">

          ⚙️

        </button>

        <button
          class="btn small danger"
          onclick="deleteTodo(${index})">

          🗑

        </button>

      </div>

    </div>

    `;
  });
}
function openTodoSettings(index) {

  const todo = todos[index];

  const newName = prompt("Name ändern:", todo.name);
  if (newName) todo.name = newName;

  const newDifficulty = prompt(
    "Schwierigkeit: leicht / mittel / schwer",
    todo.difficulty
  );

  if (newDifficulty) {
    todo.difficulty = newDifficulty;
    todo.xp = calculateXP(newDifficulty);
  }

  const newDate = prompt(
  "Zieldatum:",
  todo.targetDate || ""
);

todo.targetDate = newDate;

  saveTodos();
  renderTodos();
}
function deleteTodo(index) {

  todos.splice(index, 1);

  saveTodos();
  renderTodos();
}
function completeTodo(index) {

  const todo = todos[index];

  addXP(todo.xp);

  todos.splice(index, 1);

  saveTodos();
  renderTodos();
}



const NOGOS_KEY = "habitRPG_nogos";

let nogos = loadNogos();

function loadNogos() {
  const data = localStorage.getItem(NOGOS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveNogos() {
  localStorage.setItem(
    NOGOS_KEY,
    JSON.stringify(nogos)
  );
}
function createNogo() {

  const name =
    document.getElementById("nogo-name").value;

  const difficulty =
    document.getElementById("nogo-difficulty").value;

  const time =
    document.getElementById("nogo-time").value;

  const xp = calculateXP(difficulty);

  const nogo = {
  name,
  difficulty,
  xp,
  streak: 0,
  time,

  brokenToday: false,
  lastBroken: null,
  lastChecked: getTodayKey()
};

  nogos.push(nogo);

  saveNogos();
  renderNogos();
  closeNogoPopup();
}
function renderNogos() {

  checkNogoReset();

  const list =
    document.querySelector(".nogo-list");

  if (!list) return;

  list.innerHTML = "";

  const sortedNogos = [...nogos].sort((a, b) => {

    if (!a.time) return 1;
    if (!b.time) return -1;

    return a.time.localeCompare(b.time);
  });

  sortedNogos.forEach((n) => {

    const index = nogos.indexOf(n);

    list.innerHTML += `

    <div class="nogo-item">

      <div class="nogo-main">

        <div class="nogo-info">

          <div class="nogo-name">
            ${n.name}
          </div>

          <div class="nogo-meta">
            💀 Penalty: ${n.xp} XP
            | ⚙️ ${n.difficulty}
            ${n.time ? `| ⏰ ${n.time}` : ""}
          </div>

        </div>

        <div class="nogo-actions">

          <button
            class="btn"
            onclick="openNogoSettings(${index})">

            ⚙️

          </button>

          <button
            class="btn small danger"
            onclick="deleteNogo(${index})">

            🗑

          </button>

          <button
            class="btn fail"
            onclick="breakNogo(${index})">

            Gebrochen

          </button>

        </div>

      </div>

      <div class="nogo-penalty
        ${n.brokenToday ? "streak-off" : "streak-done"}">

        <div class="penalty-number">
          ${n.streak}
        </div>

        <div class="penalty-label">
          Clean
        </div>

      </div>

    </div>

    `;
  });
}
function openNogoSettings(index) {

  const nogo = nogos[index];

  const newName =
    prompt("Name ändern:", nogo.name);

  if (newName) {
    nogo.name = newName;
  }

  const newDifficulty = prompt(
    "Schwierigkeit: leicht / mittel / schwer",
    nogo.difficulty
  );

  if (newDifficulty) {
    nogo.difficulty = newDifficulty;
    nogo.xp = calculateXP(newDifficulty);
  }

  const newTime = prompt(
    "Uhrzeit:",
    nogo.time || ""
  );

  nogo.time = newTime;

  saveNogos();
  renderNogos();
}
function deleteNogo(index) {

  nogos.splice(index, 1);

  saveNogos();
  renderNogos();
}
function breakNogo(index) {

  const nogo = nogos[index];

  if (nogo.brokenToday) return;

  const state = getState();

  // XP ABZIEHEN
  state.xp -= nogo.xp;

  if (state.xp < 0) {
    state.xp = 0;
  }

  // STREAK RESET
  nogo.streak = 0;

  nogo.brokenToday = true;
  nogo.lastBroken = getTodayKey();

  saveState(state);
  saveNogos();

  updateUI(state);
  renderNogos();
}
function checkNogoReset() {

  const today = new Date();
  today.setHours(0,0,0,0);

  let changed = false;

  nogos.forEach(nogo => {

    // Falls noch nie geprüft
    if (!nogo.lastChecked) {
      nogo.lastChecked = getTodayKey();
      changed = true;
      return;
    }

    const lastDate = new Date(nogo.lastChecked);
    lastDate.setHours(0,0,0,0);

    // Differenz in Tagen
    const diffDays =
      Math.floor(
        (today - lastDate) / (1000 * 60 * 60 * 24)
      );

    // Nur wenn neuer Tag
    if (diffDays >= 1) {

      // WENN GESTERN CLEAN WAR
      if (!nogo.brokenToday && diffDays === 1) {

        nogo.streak += 1;

      } else {

        // Tag ausgelassen ODER gebrochen
        nogo.streak = 0;
      }

      // Reset für neuen Tag
      nogo.brokenToday = false;

      // Speichern
      nogo.lastChecked = getTodayKey();

      changed = true;
    }
  });

  if (changed) {
    saveNogos();
  }
}
document.querySelector(".add-nogo-btn")
.addEventListener("click", () => {

  document
    .getElementById("nogo-popup")
    .classList.remove("hidden");
});

function closeNogoPopup() {

  document
    .getElementById("nogo-popup")
    .classList.add("hidden");
}



function getWeekStart(date = new Date()) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);

  const day = d.getDay(); // 0 = Sonntag

  // Montag als Start
  const diff = d.getDate() - (day === 0 ? 6 : day - 1);

  d.setDate(diff);
  return d;
}
function renderWeekOverview() {
  const weekDays = document.querySelector(".week-days");
  weekDays.innerHTML = "";

  const names = ["Mo","Di","Mi","Do","Fr","Sa","So"];

  const start = getWeekStart(new Date());

  for (let i = 0; i < 7; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);

    const key = getTodayKey(date);
    const data = stats[key];

    let percent = 0;

    if (data && data.total > 0) {
      percent = Math.round((data.completed / data.total) * 100);
    }

    let color = "neutral";

    if (percent >= 80) color = "g5";
    else if (percent >= 60) color = "g3";
    else if (percent >= 40) color = "y3";
    else if (percent > 0) color = "r3";

    weekDays.innerHTML += `
      <div class="day-card ${color}">
        <div>
          <div class="day-name">${names[i]}</div>
          <div class="day-percent">${percent}%</div>
        </div>
      </div>
    `;
  }
}
function renderHistory() {
  const history = document.querySelector(".history-list");
  history.innerHTML = "";

  const baseWeek = getWeekStart(new Date());

  for (let w = 0; w < 4; w++) {
    let totalXP = 0;

    const weekStart = new Date(baseWeek);
    weekStart.setDate(baseWeek.getDate() - (w * 7));

    for (let d = 0; d < 7; d++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + d);

      const key = getTodayKey(date);

      if (stats[key]) {
        totalXP += stats[key].xp || 0;
      }
    }

    const weekNumber = getWeekNumber(weekStart);

    history.innerHTML += `
      <div class="history-item neutral">
        <span>KW ${weekNumber}</span>
        <span>+${totalXP} XP</span>
      </div>
    `;
  }
}
function getWeekNumber(date) {

  const d = new Date(
    Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    )
  );

  d.setUTCDate(
    d.getUTCDate() + 4 - (d.getUTCDay() || 7)
  );

  const yearStart =
    new Date(Date.UTC(d.getUTCFullYear(),0,1));

  return Math.ceil(
    (((d - yearStart) / 86400000) + 1) / 7
  );
}



function calculateXP(difficulty) {

  switch (difficulty) {

    case "leicht":
      return 5;

    case "mittel":
      return 15;

    case "schwer":
      return 30;

    default:
      return 5;
  }
}

function updateUI(state) {
  const levelLabel = document.querySelector(".level-label");
  const xpText = document.querySelector(".xp-text");
  const xpFill = document.querySelector(".xp-fill");

  const coins = document.getElementById("coins");
  const stateEl = document.getElementById("state");

  const needed = getXPForNextLevel(state.level);

  levelLabel.textContent = `Level ${state.level}`;
  xpText.textContent = `${state.xp} / ${needed} XP`;
  xpFill.style.width = `${(state.xp / needed) * 100}%`;

  coins.textContent = state.coins ?? "0";

  stateEl.textContent = state.state ?? "-";
}
