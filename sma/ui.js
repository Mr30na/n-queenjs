// this will generate the board without the queens
function generateBoard(id,mat) {
  let boardContainer = document.getElementById(id);
  let totalConflicts = verticalConflicts(mat)+diagonalConflicts(mat);
  document.getElementsByClassName(id)[0].textContent = "conflicts:"+totalConflicts;
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      let square = document.createElement("div");
      (i + j) % 2 === 0
        ? (square.style.backgroundColor = "black")
        : (square.style.backgroundColor = "white");
      boardContainer.appendChild(square);
    }
  }
  for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 8; j++) {
    if (mat[i][j] == 1) {
      boardContainer.children[i + j + 7 * i].appendChild(makeQueen());
    }
  }
}
}

//

function makeQueen() {
  let queen = document.createElement("div");
  queen.style.textAlign = "center";
  queen.textContent = "👑";
  queen.style.fontSize = "30px";
  return queen;
}

function optimize() {
  let opBoard = transition(copyBoard,500,0.95)
  generateBoard("optimizeBoard",opBoard)
  document.getElementsByTagName("button")[0].remove()
}
