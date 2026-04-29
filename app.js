// Simple animation on load
window.addEventListener("load", () => {
  document.querySelectorAll(".card").forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
});

// Example dynamic update
function updateStats() {
  console.log("Stats updated from backend later...");
}