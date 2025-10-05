let timer;
let seconds = 0;
let isRunning = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

function formatTime(sec) {
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const secs = sec % 60;
  return `${hrs.toString().padStart(2, "0")}:${mins
    .toString()
    .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function updateDisplay() {
  display.textContent = formatTime(seconds);
}

startBtn.addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      seconds++;
      updateDisplay();
    }, 1000);
  }
});

pauseBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  seconds = 0;
  updateDisplay();
  // 🟢 Laps remain saved
});

lapBtn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.innerHTML = `
    <span>Lap ${laps.childElementCount + 1}: ${formatTime(seconds)}</span>
    <button class="delete-lap">✖</button>
  `;

  // style each delete button
  li.querySelector(".delete-lap").addEventListener("click", (e) => {
    li.remove();
  });

  laps.appendChild(li);
});

updateDisplay();
