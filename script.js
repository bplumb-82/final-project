const messageButton = document.getElementById("messageButton");
const welcomeMessage = document.getElementById("welcomeMessage");

if (messageButton && welcomeMessage) {
  messageButton.addEventListener("click", () => {
    welcomeMessage.textContent = "Thanks for visiting my page!";
  });
}
