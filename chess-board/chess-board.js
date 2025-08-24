function initializeChessboard() {
  const container = document.getElementById("chess-container");

  const chessboard = document.createElement("div");
  chessboard.classList.add("chessboard");

  for (let row = 1; row <= 8; row++) {
    for (let col = 1; col <= 8; col++) {
      const square = document.createElement("div");
      square.classList.add("square");
      square.id = `square-${row}-${col}`;

      if ((row + col) % 2 === 0) {
        square.classList.add("white");
      } else {
        square.classList.add("black");
      }

      square.addEventListener("click", () => {

        document.querySelectorAll(".square").forEach(sq => {
          sq.classList.remove("selected");
        });


        square.classList.add("selected");
      });

      chessboard.appendChild(square);
    }
  }

  container.appendChild(chessboard);
}

window.onload = initializeChessboard;
