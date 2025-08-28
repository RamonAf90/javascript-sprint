function createLinks(teams) {
  const oldList = document.getElementById("team-list-nav");
  if (oldList) {
    oldList.remove();
  }
  const ul = document.createElement("ul");
  ul.id = "team-list-nav";
  ul.className = "team-links";

  teams.forEach(team => {
    const li = document.createElement("li");
    li.style.backgroundColor = team.primary;

    const a = document.createElement("a");
    a.href = team.url;
    a.textContent = team.name;
    a.style.color = team.secondary;
    a.target = "_blank";

    const span = document.createElement("span");
    span.textContent = "[copy]";
    span.addEventListener("click", () => {
      navigator.clipboard.writeText(team.url)
        .then(() => console.log(`${team.url} copied!`))
        .catch(err => console.error("Copy failed:", err));
    });

    li.appendChild(a);
    li.appendChild(span);
    ul.appendChild(li);
  });

  document.body.appendChild(ul);
}
