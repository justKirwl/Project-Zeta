document.addEventListener("DOMContentLoaded", () => {
  const actionBtn = document.getElementById("actionBtn");
  const message = document.getElementById("message");
  let clickCount = 0;

  actionBtn.addEventListener("click", () => {
    clickCount++;
    message.textContent = `Button clicked ${clickCount} ${clickCount === 1 ? "time" : "times"}!`;
  });
});
