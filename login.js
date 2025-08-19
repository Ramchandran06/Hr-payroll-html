document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("login-form");
  const errorMessage = document.getElementById("error-message");

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "admin@sit.com" && password === "1234") {
      errorMessage.textContent = "";

      localStorage.setItem("isAuthenticated", "true");

      window.location.href = "index.html";
    } else {
      errorMessage.textContent = "Invalid email or password.";
    }
  });
});
