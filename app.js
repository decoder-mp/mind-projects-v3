// Digital clock updater
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('digitalClock').textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();

// Tasks
const tasks = [
  "🌄 Morning Ritual — Drink aloe water and breathe (20 mins)",
  "📚 English Quest — Learn one new word + sentence (20 mins)",
  "💡 Research Quest — Find a fact about art or finance (25 mins)",
  "📝 Notes Quest — Write one reflection paragraph (30 mins)",
  "🌙 Evening Care — Wash your face, breathe, reflect (20 mins)"
];

const taskList = document.getElementById('taskList');
const revealBtn = document.getElementById('revealTask');
const successMsg = document.getElementById('successMessage');

let currentTask = 0;

revealBtn.addEventListener('click', () => {
  if (currentTask < tasks.length) {
    const li = document.createElement('li');
    li.textContent = tasks[currentTask];
    li.addEventListener('click', () => {
      li.classList.toggle('done');
      if ([...taskList.children].every(task => task.classList.contains('done'))) {
        successMsg.classList.remove('hidden');
      }
    });
    taskList.appendChild(li);
    currentTask++;
    if (currentTask === tasks.length) {
      revealBtn.disabled = true;
      revealBtn.textContent = "All Steps Revealed";
    }
  }
});
