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
});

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

function randomNeighbor(mat){
    let result = mat.map(row => row.slice());
    let x = Math.floor(Math.random() * 8);

    let queen = result[x].indexOf(1);
    let newCol;
    do {
        newCol = Math.floor(Math.random() * 8);
    } while (newCol === queen);

    result[x][queen] = 0;
    result[x][newCol] = 1;

    return result;
}

function transition(mat,t0,alpha){
    let tol = 0.00000001;
    let t = t0;
    let current = mat;
    while(t > tol && (verticalConflicts(current) + diagonalConflicts(current)) > 0){
    if(t<tol || (verticalConflicts(current) + diagonalConflicts(current)) == 0){
        return current;
    }
    let neighbor = randomNeighbor(current);
    let delta_e = (verticalConflicts(current)+diagonalConflicts(current)) - (verticalConflicts(neighbor)+diagonalConflicts(neighbor))
    if(delta_e>=0 || Math.random() <Math.exp(delta_e / t)){
        current = neighbor;
    }
    t = alpha * t
    
    }
return current
}