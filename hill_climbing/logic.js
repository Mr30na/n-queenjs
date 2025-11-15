function createBoard() {
  let board = [];
  for (let i = 0; i < 8; i++) {
    board.push([]);
    for (let j = 0; j < 8; j++) {
      board[i][j] = 0;
    }
  }
  for (let i = 0; i < 8; i++) {
    let pieceIndex = Math.floor(Math.random() * 8);
    board[i][pieceIndex] = 1;
  }
  return board;
}
let boardMatrix = createBoard();
let copyBoard = boardMatrix.map((e) => {
  return e.slice();
}); // for using board in ui script


function verticalConflicts(matrix) {
  let conflicts = 0;
  for (let i = 0; i < 8; i++) {
    let queens = 0;
    for (let j = 0; j < 8; j++) {
      if (matrix[j][i] == 1) {
        queens += 1;
      }
    }
    if (queens > 1) {
      for (let i = 1; i < queens; i++) {
        conflicts += i;
      }
    }
  }

  return conflicts;
}

function diagonalConflicts(matrix) {
  let conflicts = 0;
  // check diagonals from top lef to right bottom
  for (let d = 0; d <= 2 * (8 - 1); d++) {
    const diagonal = [];
    let queens = 0;
    for (let i = 0; i < 8; i++) {
      let j = d - i;
      if (j >= 0 && j < 8) {
        diagonal.push(matrix[i][j]);
      }
    }
    diagonal.map((sq) => {
      sq == 1 ? queens++ : (queens += 0);
    });
    if (queens > 1) {
      for (let i = 1; i < queens; i++) {
        conflicts += i;
      }
    }
  }
  //

  //This loop check diagonals from top-right to left-bottom
  for (let d = -7; d <= 7; d++) {
    const diagonal = [];
    let queens = 0;
    for (let i = 0; i < 8; i++) {
      let j = i - d;
      if (j >= 0 && j < 8) {
        diagonal.push(matrix[i][j]);
      }
    }
    diagonal.map((sq) => {
      sq == 1 ? queens++ : (queens += 0);
    });
    if (queens > 1) {
      for (let i = 1; i < queens; i++) {
        conflicts += i;
      }
    }
  }

  return conflicts;
}


function transition(boardMatrix) {
  let solution = boardMatrix.map((arr) => {
    return arr.slice();
  });
  while (true) {
    let solConflict = verticalConflicts(solution) + diagonalConflicts(solution);
    let leastConflict = 999999999;
    let bestX = 0,
      bestY = 0;
    for (let i = 0; i < 8; i++) {
      let queenIndex = solution[i].indexOf(1);

      for (let j = 0; j < 8; j++) {
        if (j == queenIndex) continue;
        let temp = solution.map((arr) => {
          return arr.slice();
        });
        temp[i][j] = 1;
        temp[i][queenIndex] = 0;
        let tempConflict = verticalConflicts(temp) + diagonalConflicts(temp);

        if (tempConflict < leastConflict) {
          leastConflict = tempConflict;
          bestX = i;
          bestY = j;
        }
      }
    }
    if (solConflict > leastConflict || leastConflict == 0) {
      let oldQ = solution[bestX].indexOf(1);
      solution[bestX][oldQ] = 0;
      solution[bestX][bestY] = 1;
    } else {
      break;
    }
  }
  return solution;
}
