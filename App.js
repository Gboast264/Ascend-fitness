// LOGIN
function login() {
  const name = document.getElementById("username").value;
  if (!name) return;
  localStorage.setItem("user", name);
  window.location.href = "dashboard.html";
}

// DAY SELECT
function selectDay(day) {
  localStorage.setItem("day", day);
  window.location.href = "workout.html";
}

// PROFILE
function goProfile() {
  window.location.href = "profile.html";
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

// LOAD WORKOUT
const workouts = {
  "Chest & Triceps": [
    "Bench Press (Barbell)",
    "Dumbbell Press",
    "Chest Fly Machine",
    "Cable Fly",
    "Tricep Pushdown",
    "Overhead Cable Extension"
  ],
  "Back & Biceps": [
    "Lat Pulldown",
    "Seated Row",
    "Single Arm Dumbbell Row",
    "Cable Row",
    "Dumbbell Curl",
    "Cable Curl"
  ],
  "Legs": [
    "Leg Press",
    "Hamstring Curl",
    "Leg Extension",
    "Dumbbell Lunges",
    "Standing Calf Raise"
  ],
  "Shoulders": [
    "Dumbbell Shoulder Press",
    "Lateral Raise",
    "Rear Delt Machine",
    "Cable Lateral Raise"
  ],
  "Arms": [
    "EZ Bar Curl",
    "Incline Dumbbell Curl",
    "Cable Pushdown",
    "Skullcrushers"
  ]
};

// AUTO LOAD
document.addEventListener("DOMContentLoaded", () => {
  const dayTitle = document.getElementById("dayTitle");
  const list = document.getElementById("exerciseList");
  const profile = document.getElementById("profileName");

  if (dayTitle && list) {
    const day = localStorage.getItem("day");
    dayTitle.innerText = day;
    workouts[day].forEach(ex => {
      const btn = document.createElement("button");
      btn.innerText = ex;
      list.appendChild(btn);
    });
  }

  if (profile) {
    profile.innerText = localStorage.getItem("user");
  }
});