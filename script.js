// Fun messages when egg is cracked
const eggMessages = [
  "Crack! A sunny-side-up appears 🍳",
  "Surprise! You found a golden yolk 🥇",
  "The egg cracked open to reveal… breakfast! 😋",
  "Boom! Omelette time 🥘",
  "Whoops! The chick just hatched 🐥"
];

document.getElementById("eggBtn").addEventListener("click", () => {
  const message = eggMessages[Math.floor(Math.random() * eggMessages.length)];
  document.getElementById("eggMessage").textContent = message;
});
