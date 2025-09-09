// Login
function login() {
  let username = document.getElementById("username").value;
  if (username) {
    localStorage.setItem("username", username);
    window.location.href = "dashboard.html";
  } else {
    alert("Enter username");
  }
}

function logout() {
  localStorage.removeItem("username");
  window.location.href = "index.html";
}

// Profile
function saveProfile() {
  let weight = document.getElementById("weight").value;
  let height = document.getElementById("height").value;
  localStorage.setItem("profile", JSON.stringify({weight, height}));
  alert("Profile saved!");
}

// Diet Plan
function generateDietPlan() {
  let plan = "🍎 Breakfast: Oats\n🥗 Lunch: Salad + Chicken\n🍲 Dinner: Veg Soup";
  document.getElementById("plan-output").innerText = plan;
}

// Meal Tracker
function addMeal() {
  let meal = document.getElementById("meal").value;
  let calories = document.getElementById("calories").value;
  if (meal && calories) {
    let li = document.createElement("li");
    li.innerText = `${meal} - ${calories} kcal`;
    document.getElementById("meal-list").appendChild(li);
  }
}

// Tips
const tips = [
  "Drink 8 glasses of water daily",
  "Eat more vegetables and fruits",
  "Avoid sugary drinks",
  "Get enough sleep for better metabolism"
];
function showTip() {
  let randomTip = tips[Math.floor(Math.random() * tips.length)];
  document.getElementById("tip").innerText = randomTip;
}
showTip();

// Progress (chart demo)
const ctx = document.getElementById('progressChart').getContext('2d');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ["Day 1","Day 2","Day 3","Day 4"],
    datasets: [{
      label: "Calories",
      data: [2000, 1800, 1900, 2100]
    }]
  }
});
