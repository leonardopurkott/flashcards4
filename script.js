document.addEventListener("DOMContentLoaded", () => {
  const welcome = document.getElementById("welcome-screen");
  const login = document.getElementById("login-screen");

  // Ao clicar em qualquer parte da tela inicial, ela sobe e o login aparece
  welcome.addEventListener("click", () => {
    welcome.classList.add("hide");
    login.classList.add("show");
  });
});
