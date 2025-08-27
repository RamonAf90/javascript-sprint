function initializeAlphaJail() {
  const existingZones = document.querySelectorAll(".zone");
  existingZones.forEach(n => n.remove());

  const outside = document.createElement("div");
  outside.className = "zone outside";
  const inside = document.createElement("div");
  inside.className = "zone inside";
  document.body.append(outside, inside);

  let currentChar = null;
  let mouseX = 0;
  let mouseY = 0;
  let prevInside = false;

  function isInJail(x, y) {
    const r = inside.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  }

  document.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    const nowInside = isInJail(mouseX, mouseY);

    if (currentChar && currentChar.classList.contains("follow")) {
      if (nowInside) {
        if (!currentChar.classList.contains("trapped")) {
          currentChar.classList.add("trapped");
          currentChar.style.background = "var(--orange)";
        }
        const rect = inside.getBoundingClientRect();
        const halfW = currentChar.offsetWidth / 2;
        const halfH = currentChar.offsetHeight / 2;
        const cx = Math.min(rect.right - halfW, Math.max(rect.left + halfW, mouseX));
        const cy = Math.min(rect.bottom - halfH, Math.max(rect.top + halfH, mouseY));
        currentChar.style.left = cx + "px";
        currentChar.style.top = cy + "px";
      } else {
        currentChar.style.left = mouseX + "px";
        currentChar.style.top = mouseY + "px";
      }
    }

    if (prevInside && !nowInside) {
      if (currentChar && currentChar.classList.contains("follow")) {
        currentChar.classList.remove("follow");
        const rect = inside.getBoundingClientRect();
        const halfW = currentChar.offsetWidth / 2;
        const halfH = currentChar.offsetHeight / 2;
        const cx = Math.min(rect.right - halfW, Math.max(rect.left + halfW, mouseX));
        const cy = Math.min(rect.bottom - halfH, Math.max(rect.top + halfH, mouseY));
        currentChar.style.left = cx + "px";
        currentChar.style.top = cy + "px";
        currentChar = null;
      }
    }

    prevInside = nowInside;
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      document.querySelectorAll(".character").forEach(c => c.remove());
      currentChar = null;
      return;
    }
    if (!/^[a-z]$/.test(e.key)) return;

    if (currentChar) {
      currentChar.classList.remove("follow");
      currentChar = null;
    }

    const char = document.createElement("div");
    char.className = "character follow";
    char.textContent = e.key;
    char.style.position = "fixed";
    char.style.left = mouseX + "px";
    char.style.top = mouseY + "px";
    char.style.transform = "translate(-50%, -50%)";
    char.style.background = "white";
    char.style.pointerEvents = "none";

    document.body.appendChild(char);
    currentChar = char;

    if (isInJail(mouseX, mouseY)) {
      currentChar.classList.add("trapped");
      currentChar.style.background = "var(--orange)";
      const rect = inside.getBoundingClientRect();
      const halfW = currentChar.offsetWidth / 2;
      const halfH = currentChar.offsetHeight / 2;
      const cx = Math.min(rect.right - halfW, Math.max(rect.left + halfW, mouseX));
      const cy = Math.min(rect.bottom - halfH, Math.max(rect.top + halfH, mouseY));
      currentChar.style.left = cx + "px";
      currentChar.style.top = cy + "px";
    }
  });
}

window.initializeAlphaJail = initializeAlphaJail;
