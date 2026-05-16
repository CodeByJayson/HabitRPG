function toggleHabitDone(id) {
  const habit = STATE.habits.find(h => h.id === id);
  if (!habit) return;

  if (!habit.doneToday) {
    habit.doneToday = true;
    habit.streak++;
    addXP(habit.xp);
  }

  saveState();
  renderHabits();
}

function deleteHabit(id) {
  STATE.habits = STATE.habits.filter(h => h.id !== id);
  saveState();
  renderHabits();
}