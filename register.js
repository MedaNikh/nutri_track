function registerUser() {
  let username = document.getElementById("reg-username").value.trim();
  let password = document.getElementById("reg-password").value;
  let confirm = document.getElementById("reg-confirm").value;

  if (!username || !password || !confirm) {
    alert("Please fill in all fields.");
    return;
  }

  if (password !== confirm) {
    alert("Passwords do not match.");
    return;
  }

  // Store credentials in localStorage (demo only)
  let users = JSON.parse(localStorage.getItem("users")) || {};
  if (users[username]) {
    alert("Username already exists. Try another.");
    return;
  }

  users[username] = password;
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! Please login.");
  window.location.href = "index.html";
}
