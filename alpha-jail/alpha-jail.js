const ORANGE = "var(--orange)";

const outside = document.createElement("div");
outside.className = "zone outside";

const inside = document.createElement("div");
inside.className = "zone inside";

document.body.append(outside, inside);

let currentChar = null;
let mouseX = 0;
let mouseY = 0;

function isInJail(x, y) {
  const r = inside.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (currentChar && currentChar.classList.contains("follow")) {
    currentChar.style.left = mouseX + "px";
    currentChar.style.top = mouseY + "px";
  }
});

inside.addEventListener("mouseenter", () => {
  if (currentChar && currentChar.classList.contains("follow")) {
    currentChar.classList.add("trapped");
    currentChar.style.background = ORANGE;
  }
});

inside.addEventListener("mousemove", () => {
  if (currentChar && currentChar.classList.contains("follow")) {
    currentChar.style.left = mouseX + "px";
    currentChar.style.top = mouseY + "px";
  }
});

inside.addEventListener("mouseleave", () => {
  if (currentChar) {
    currentChar.classList.remove("follow");
    currentChar = null;
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".character").forEach((c) => c.remove());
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

  if (isInJail(mouseX, mouseY)) {
    char.classList.add("trapped");
    char.style.background = ORANGE;
  }

  document.body.appendChild(char);
  currentChar = char;
});
