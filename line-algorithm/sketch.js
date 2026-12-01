// Bresenham's Line Algorithm
// Personal Project

const CELL_SIZE = 100;

let rows;
let cols;
let grid;

async function setup() {
  rows = Math.floor(windowHeight * 0.85/CELL_SIZE);
  cols = Math.floor(windowWidth * 0.85/CELL_SIZE);
  createCanvas(cols*CELL_SIZE, rows*CELL_SIZE);
  grid = generateEmptyGrid(cols, rows);
}

function draw() {
  background(220);
  displayGrid();
}

function displayGrid() {

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (grid[y][x] === 0) {
        fill("black");
      }
      else if (grid[y][x] === 1) {
        fill("white");
      }
      square(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE);
    }
  }

}

function generateRandomGrid(cols, rows) {

  let newGrid = [];
  for (let y = 0; y < rows; y++) {
    newGrid.push([]);
    for (let x = 0; x < cols; x++) {
      if (random(100) < 50) {
        newGrid[y].push(0);
      }
      else {
        newGrid[y].push(1);
      }
    }
  }
  return newGrid;

}

function generateEmptyGrid(cols, rows) {

  let newGrid = [];
  for (let y = 0; y < rows; y++) {
    newGrid.push([]);
    for (let x = 0; x < cols; x++) {
      newGrid[y].push(1);
    }
  }
  return newGrid;

}

function mousePressed() {

  let x = Math.floor(mouseX/CELL_SIZE);
  let y = Math.floor(mouseY/CELL_SIZE);

  // self
  // toggleCell(x, y);

  plotLine(2, 2, x, y);

}

// function toggleCell(x, y) {

//   if (x >= 0 && x < cols && y >= 0 && y < rows) {

//     if (grid[y][x] === 1) {
//       grid[y][x] = 0;
//     }
//     else {
//       grid[y][x] = 1;
//     }

//   }

// }

function keyPressed() {

  // if (key === "r") {
  //   grid = generateRandomGrid(cols, rows);
  // }
  if (key === "e") {
    grid = generateEmptyGrid(cols, rows);
  }

}

function plotLine(x0, y0, x1, y1) {

  dx = abs(x1 - x0);
  sx = x0 < x1 ? 1 : -1;
  dy = -abs(y1 - y0);
  sy = y0 < y1 ? 1 : -1;
  error = dx + dy;
  
  while (true) {
    grid[y0][x0] = 0;
    e2 = 2 * error;
    if (e2 >= dy) {
      if (x0 === x1) {
        break;
      }
      else {
        error = error + dy;
        x0 = x0 + sx;
      }
    }
    if (e2 <= dx) {
      if (y0 === y1) {
        break;
      }
      else {
        error = error + dx;
        y0 = y0 + sy;
      }
    }
  }
}