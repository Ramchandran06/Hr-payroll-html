
document.addEventListener("DOMContentLoaded", function () {
  const forgotForm = document.getElementById("forgot-form");

  forgotForm.addEventListener("submit", function (event) {
    event.preventDefault(); 

    console.log("Sending password reset link...");

  
    alert(
      "If an account with this email exists, a password reset link has been sent."
    );

  
    window.location.href = "login.html";
  });
});
