// Core Variables
let count = 0;

// References
const text = document.getElementById("text");
const button = document.getElementById("button0");

// Events
button.addEventListener("click", () => {
  changeText();
  increaseNumber();
  updateNumber();
});

// Functions
function increaseNumber() {
  count += 1;
}

function updateNumber() {
  text.innerText = count.toString();
}

function changeText() {
  button.innerText = "Ouch!";
}
