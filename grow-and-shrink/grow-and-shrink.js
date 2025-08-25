
function initializeGrowAndShrink() {

  const oldLetters = document.querySelector(".letter-container");
  const oldButtons = document.querySelector(".button-container");
  if (oldLetters) oldLetters.remove();
  if (oldButtons) oldButtons.remove();

  const letterContainer = document.createElement("div");
  letterContainer.classList.add("letter-container");

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  let selectedIndex = 0; 
  let fontSizes = Array(alphabet.length).fill(14); 

  alphabet.forEach((letter, i) => {
    const div = document.createElement("div");
    div.classList.add("letter");
    div.id = letter.toLowerCase();
    div.textContent = letter;

    if (i === selectedIndex) div.classList.add("selected");

    div.style.fontSize = fontSizes[i] + "px";

    div.addEventListener("click", () => {
      document
        .querySelectorAll(".letter")
        .forEach((l) => l.classList.remove("selected"));

      selectedIndex = i;
      div.classList.add("selected");
    });

    letterContainer.appendChild(div);
  });

  const buttonContainer = document.createElement("div");
  buttonContainer.classList.add("button-container");

  const prevBtn = document.createElement("button");
  prevBtn.id = "prev";
  prevBtn.textContent = "<";

  const nextBtn = document.createElement("button");
  nextBtn.id = "next";
  nextBtn.textContent = ">";

  const decreaseBtn = document.createElement("button");
  decreaseBtn.id = "decrease";
  decreaseBtn.textContent = "-";

  const increaseBtn = document.createElement("button");
  increaseBtn.id = "increase";
  increaseBtn.textContent = "+";

  buttonContainer.append(prevBtn, nextBtn, decreaseBtn, increaseBtn);

  prevBtn.addEventListener("click", () => {
    changeSelection((selectedIndex - 1 + alphabet.length) % alphabet.length);
  });

  nextBtn.addEventListener("click", () => {
    changeSelection((selectedIndex + 1) % alphabet.length);
  });

  decreaseBtn.addEventListener("click", () => {
    if (fontSizes[selectedIndex] > 10) {
      fontSizes[selectedIndex] -= 2;
      updateFontSize();
    }
  });

  increaseBtn.addEventListener("click", () => {
    if (fontSizes[selectedIndex] < 26) {
      fontSizes[selectedIndex] += 2;
      updateFontSize();
    }
  });

  function changeSelection(newIndex) {
    const letters = document.querySelectorAll(".letter");
    letters[selectedIndex].classList.remove("selected");
    selectedIndex = newIndex;
    letters[selectedIndex].classList.add("selected");
  }

  function updateFontSize() {
    const letters = document.querySelectorAll(".letter");
    letters[selectedIndex].style.fontSize = fontSizes[selectedIndex] + "px";
  }

  document.body.append(letterContainer, buttonContainer);
}

window.initializeGrowAndShrink = initializeGrowAndShrink;
