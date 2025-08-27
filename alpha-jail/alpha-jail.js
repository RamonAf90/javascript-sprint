function initializeAlphaJail() {

  const outside = document.createElement("div");
  outside.classList.add("zone", "outside");

  const inside = document.createElement("div");
  inside.classList.add("zone", "inside");

  document.body.append(outside, inside);

  let currentChar = null;
  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (currentChar && currentChar.classList.contains("follow")) {
      currentChar.style.left = `${mouseX - currentChar.offsetWidth / 2}px`;
      currentChar.style.top = `${mouseY - currentChar.offsetHeight / 2}px`;
    }
  });
  document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (key === "Escape") {
      document.querySelectorAll(".character").forEach((c) => c.remove());
      currentChar = null;
      return;
    }

    if (/^[a-z]$/.test(key)) {
      if (currentChar) {
        currentChar.classList.remove("follow");
      }

      const charDiv = document.createElement("div");
      charDiv.classList.add("character", "follow");
      charDiv.textContent = key;
      charDiv.style.left = `${mouseX}px`;
      charDiv.style.top = `${mouseY}px`;

      document.body.appendChild(charDiv);
      currentChar = charDiv;
    }
  });

  inside.addEventListener("mouseenter", () => {
    if (currentChar && currentChar.classList.contains("follow")) {
      currentChar.classList.add("trapped");
    }
  });

  inside.addEventListener("mouseleave", () => {
    if (currentChar && currentChar.classList.contains("follow")) {
      currentChar.classList.remove("follow");
      currentChar = null;
    }
  });
}

window.initializeAlphaJail = initializeAlphaJail;
