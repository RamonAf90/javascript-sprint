 
function initializeChessboard() {

  const existing = document.querySelector(".chessboard");
  if (existing) existing.remove();

  const board = document.createElement("div");
  board.classList.add("chessboard");

  let activeSquare = null;

  for (let row = 1; row <= 8; row++) {
    for (let col = 1; col <= 8; col++) {
      const square = document.createElement("div");
      square.classList.add("square");
      square.id = `square-${row}-${col}`;

      const isWhite = (row + col) % 2 === 0;
      square.classList.add(isWhite ? "white" : "black");

      square.addEventListener("click", () => {

        if (activeSquare === square) {
          square.classList.remove("selected");
          activeSquare = null;
          return;
        }

        if (activeSquare) activeSquare.classList.remove("selected");

        square.classList.add("selected");
        activeSquare = square;
      });

      board.appendChild(square);
    }
  }

  document.body.appendChild(board);
  return board;
}

window.initializeChessboard = initializeChessboard;
