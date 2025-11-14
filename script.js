let coin = document.getElementById("coin");
let flipButton = document.getElementById("flipButton");
let result = document.getElementById("result");
let headsCount = document.getElementById("headsCount");
let tailsCount = document.getElementById("tailsCount");
let historyList = document.getElementById("historyList");
let clearButton = document.getElementById("clearButton");

// Variables to store our data
let heads = 0;
let tails = 0;
let history = [];
let isFlipping = false;

// Function to flip the coin
function flipCoin() {
  // Don't flip if already flipping
  if (isFlipping) return;

  // Set flipping to true and disable button
  isFlipping = true;
  flipButton.disabled = true;
  result.textContent = "";

  // Add the flipping animation to the coin
  coin.classList.add("flipping");

  // Generate random result (true = heads, false = tails)
  let isHeads = Math.random() < 0.5;

  // Show result after 2 seconds (when animation finishes)
  setTimeout(function () {
    showResult(isHeads);
    coin.classList.remove("flipping");
    isFlipping = false;
    flipButton.disabled = false;
  }, 2000);
}

// Function to show the result
function showResult(isHeads) {
  let resultText;

  if (isHeads) {
    resultText = "HEADS";
    heads = heads + 1;
    headsCount.textContent = heads;
    coin.style.transform = "rotateY(0deg)";
  } else {
    resultText = "TAILS";
    tails = tails + 1;
    tailsCount.textContent = tails;
    coin.style.transform = "rotateY(180deg)";
  }

  // Show the result message
  result.textContent = "🎉 " + resultText + "!";

  // Add to history
  addToHistory(resultText.toLowerCase());
}

// Function to add result to history
function addToHistory(result) {
  // Add new result to the beginning of history array
  history.unshift(result);

  // Keep only last 20 flips
  if (history.length > 20) {
    history = history.slice(0, 20);
  }

  // Update the history display
  updateHistoryDisplay();
}

// Function to update history display
function updateHistoryDisplay() {
  if (history.length === 0) {
    historyList.innerHTML =
      '<span style="color: #888; font-style: italic;">No flips yet</span>';
    return;
  }

  let historyHTML = "";
  for (let i = 0; i < history.length; i++) {
    let result = history[i];
    let firstLetter = result.charAt(0).toUpperCase();
    historyHTML +=
      '<span class="history-item ' + result + '">' + firstLetter + "</span>";
  }
  historyList.innerHTML = historyHTML;
}

// Function to clear all history and reset counters
function clearHistory() {
  heads = 0;
  tails = 0;
  history = [];

  headsCount.textContent = "0";
  tailsCount.textContent = "0";
  result.textContent = "";
  updateHistoryDisplay();

  // Reset coin position
  coin.style.transform = "rotateY(0deg)";
}

// Function to create particle effects
function createParticle() {
  let particle = document.createElement("div");
  particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: #64ffda;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: 50%;
                top: 50%;
            `;

  document.body.appendChild(particle);

  let angle = Math.random() * Math.PI * 2;
  let velocity = Math.random() * 100 + 50;
  let gravity = 0.5;
  let vx = Math.cos(angle) * velocity;
  let vy = Math.sin(angle) * velocity;
  let x = 0;
  let y = 0;
  let opacity = 1;

  function animate() {
    x += vx * 0.02;
    y += vy * 0.02;
    vy += gravity;
    opacity -= 0.02;

    particle.style.transform = `translate(${x}px, ${y}px)`;
    particle.style.opacity = opacity;

    if (opacity > 0) {
      requestAnimationFrame(animate);
    } else {
      document.body.removeChild(particle);
    }
  }

  animate();
}

// Function to create multiple particles
function createParticles() {
  for (let i = 0; i < 15; i++) {
    setTimeout(function () {
      createParticle();
    }, i * 50);
  }
}

// Add event listeners when page loads
window.onload = function () {
  // Add click event to flip button
  flipButton.addEventListener("click", function () {
    flipCoin();
    //createParticles();
  });

  // Add click event to coin itself
  coin.addEventListener("click", function () {
    flipCoin();
    //createParticles();
  });

  // Add click event to clear button
  clearButton.addEventListener("click", clearHistory);
};
