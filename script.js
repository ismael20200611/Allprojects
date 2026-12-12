
const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");
const errorText = document.getElementById("errorText");
const loginButton = document.getElementById("loginButton");
const buttonText = document.getElementById("buttonText");

document.getElementById("togglePassword").addEventListener("click", () => {
  password.type = password.type === "password" ? "text" : "password";
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  errorMessage.classList.remove("show");

  loginButton.disabled = true;
  buttonText.textContent = "Checking...";

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email.value.trim(),
        password: password.value
      })
    });

    const result = await response.json();

    if (response.ok && result.success) {
      buttonText.textContent = "Welcome!";
      window.location.href = "/home.html";
      return;
    }

    errorText.textContent = "Incorrect email or password. Please try again.";
    errorMessage.classList.add("show");
    password.value = "";
    password.focus();

  } catch (error) {
    errorText.textContent = "Connection error. Please try again.";
    errorMessage.classList.add("show");
  }

  loginButton.disabled = false;
  buttonText.textContent = "Sign In";
});
