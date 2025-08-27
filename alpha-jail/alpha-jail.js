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
      if (currentChar.classList.contains("trapped")) {
        const rect = inside.getBoundingClientRect();
        const halfW = currentChar.offsetWidth / 2;
        const halfH = currentChar.offsetHeight / 2;

        let newX = Math.min(
          rect.right - halfW,
          Math.max(rect.left + halfW, mouseX)
        );
        let newY = Math.min(
          rect.bottom - halfH,
          Math.max(rect.top + halfH, mouseY)
        );

        currentChar.style.left = `${newX - halfW}px`;
        currentChar.style.top = `${newY - halfH}px`;
      } else {
        currentChar.style.left = `${mouseX - currentChar.offsetWidth / 2}px`;
        currentChar.style.top = `${mouseY - currentChar.offsetHeight / 2}px`;
      }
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
        currentChar.classList.remove("trapped");
      }

      const charDiv = document.createElement("div");
      charDiv.classList.add("character", "follow");
      charDiv.textContent = key;

      charDiv.style.left = `${mouseX - 15}px`; 
      charDiv.style.top = `${mouseY - 15}px`;

      document.body.appendChild(charDiv);
      currentChar = charDiv;

      const rect = inside.getBoundingClientRect();
      if (
        mouseX >= rect.left &&
        mouseX <= rect.right &&
        mouseY >= rect.top &&
        mouseY <= rect.bottom
      ) {
        currentChar.classList.add("trapped");
      }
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
      currentChar.classList.remove("trapped");
      currentChar = null;
    }
  });
}

window.initializeAlphaJail = initializeAlphaJail;
