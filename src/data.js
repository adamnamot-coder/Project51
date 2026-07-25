const START_DATE = new Date(2026, 6, 25); // July 25, 2026

function formatDate(date) {
  return `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;
}

function toISODate(date) {
  return date.toISOString().split('T')[0];
}

export function generateTasks() {
  const tasks = [];
  for (let i = 0; i < 51; i++) {
    const start = new Date(START_DATE);
    start.setDate(start.getDate() + i * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);

    tasks.push({
      id: i + 1,
      week: i + 1,
      startDate: toISODate(start),
      endDate: toISODate(end),
      dateLabel: `${formatDate(start)} – ${formatDate(end)}`,
      title: `Týden ${i + 1}: Název úkolu`,
      description: `Zde bude detailní popis úkolu pro týden ${i + 1}...`,
      completed: false,
      completedAt: null,
    });
  }
  return tasks;
}

const STORAGE_KEY = 'project51_tasks';

export function loadTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  const tasks = generateTasks();
  saveTasks(tasks);
  return tasks;
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function getCurrentWeekIndex(tasks) {
  const now = new Date();
  const todayStr = toISODate(now);
  // Find the first uncompleted task whose week contains today or is in the future
  for (let i = 0; i < tasks.length; i++) {
    if (!tasks[i].completed && tasks[i].endDate >= todayStr) {
      return i;
    }
  }
  // Fallback: first uncompleted
  const idx = tasks.findIndex((t) => !t.completed);
  return idx >= 0 ? idx : 0;
}
