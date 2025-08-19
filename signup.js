document.addEventListener("DOMContentLoaded", function () {
  const signupForm = document.getElementById("signup-form");

  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    console.log("Signing up...");

    window.location.href = "login.html";
  });
});
