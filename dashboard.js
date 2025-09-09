// --------------- LOGOUT ----------------
function logout() {
  localStorage.removeItem("username");
  window.location.href = "index.html";
}

// --------------- PROFILE ----------------
function saveProfile() {
  let weight = document.getElementById("weight").value;
  let height = document.getElementById("height").value;

  if (weight && height) {
    let profile = { weight, height };
    localStorage.setItem("profile", JSON.stringify(profile));
    alert("Profile saved!");
  } else {
    alert("Please enter both weight and height.");
  }
}

// Load saved profile on dashboard load
window.onload = function () {
  let profile = JSON.parse(localStorage.getItem("profile"));
  if (profile) {
    document.getElementById("weight").value = profile.weight;
    document.getElementById("height").value = profile.height;
  }

  showTip();
  renderMeals();
  renderChart();
};

// --------------- DIET PLAN ----------------
function generateDietPlan() {
  let plan = `
    🍎 Breakfast: Oats + Banana  
    🥗 Lunch: Grilled Chicken + Salad  
    🍲 Dinner: Vegetable Soup + Brown Rice  
    🥤 Snack: Greek Yogurt
  `;
  document.getElementById("plan-output").innerText = plan;
}

// --------------- MEAL TRACKER ----------------
function addMeal() {
  let meal = document.getElementById("meal").value;
  let calories = document.getElementById("calories").value;

  if (meal && calories) {
    let meals = JSON.parse(localStorage.getItem("meals")) || [];
    meals.push({ meal, calories: parseInt(calories) });
    localStorage.setItem("meals", JSON.stringify(meals));

    document.getElementById("meal").value = "";
    document.getElementById("calories").value = "";
    renderMeals();
    renderChart();
  } else {
    alert("Enter meal name and calories.");
  }
}

function renderMeals() {
  let meals = JSON.parse(localStorage.getItem("meals")) || [];
  let mealList = document.getElementById("meal-list");
  mealList.innerHTML = "";

  let totalCalories = 0;

  meals.forEach((item) => {
    let li = document.createElement("li");
    li.innerText = `${item.meal} - ${item.calories} kcal`;
    mealList.appendChild(li);
    totalCalories += item.calories;
  });

  if (totalCalories > 0) {
    let summary = document.createElement("li");
    summary.innerHTML = `<strong>Total: ${totalCalories} kcal</strong>`;
    mealList.appendChild(summary);
  }
}

// --------------- TIPS ----------------
const tips = [
  "💧 Drink at least 8 glasses of water daily.",
  "🥦 Add more vegetables and fruits to your meals.",
  "🚶 Aim for at least 30 minutes of walking daily.",
  "🍵 Avoid sugary drinks and replace them with green tea.",
  "😴 Get 7-8 hours of quality sleep for better metabolism."
];

function showTip() {
  let randomTip = tips[Math.floor(Math.random() * tips.length)];
  document.getElementById("tip").innerText = randomTip;
}

// --------------- PROGRESS CHART ----------------
let chart;

function renderChart() {
  let meals = JSON.parse(localStorage.getItem("meals")) || [];
  let dailyCalories = {};

  // Group calories by date
  meals.forEach((item) => {
    let today = new Date().toLocaleDateString();
    if (!dailyCalories[today]) dailyCalories[today] = 0;
    dailyCalories[today] += item.calories;
  });

  let labels = Object.keys(dailyCalories);
  let data = Object.values(dailyCalories);

  let ctx = document.getElementById("progressChart").getContext("2d");

  if (chart) {
    chart.destroy(); // Destroy old chart before re-render
  }

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels.length ? labels : ["No Data"],
      datasets: [
        {
          label: "Calories Intake",
          data: data.length ? data : [0],
          borderColor: "#2193b0",
          backgroundColor: "rgba(33, 147, 176, 0.2)",
          tension: 0.3,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true }
      }
    }
  });
}
