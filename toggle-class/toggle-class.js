function initializeToggleClass() {

  const oldContent = document.getElementById("content");
  const oldControls = document.querySelector(".controls");
  if (oldContent) oldContent.remove();
  if (oldControls) oldControls.remove();

  const contentDiv = document.createElement("div");
  contentDiv.id = "content";

  const paragraph = document.createElement("p");
  paragraph.textContent = "code";

  contentDiv.appendChild(paragraph);

  const controlsDiv = document.createElement("div");
  controlsDiv.classList.add("controls");

  const buttons = [
    { id: "bold", text: "B", target: paragraph, class: "bold" },
    { id: "italic", text: "I", target: paragraph, class: "italic" },
    { id: "underline", text: "U", target: paragraph, class: "underline" },
    { id: "highlight", text: "Highlight", target: contentDiv, class: "highlight" },
  ];

  buttons.forEach(({ id, text, target, class: className }) => {
    const btn = document.createElement("button");
    btn.id = id;
    btn.textContent = text;

    btn.addEventListener("click", () => {
      target.classList.toggle(className);
    });

    controlsDiv.appendChild(btn);
  });

  document.body.append(contentDiv, controlsDiv);
}

window.initializeToggleClass = initializeToggleClass;
