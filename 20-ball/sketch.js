// Ball OOP

class Ball {

  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.dx = random(-5, 5);
    this.dy = random(-5, 5);
    this.radius = random(15, 100);
    this.color = {r: random(255), g: random(255), b: random(255)};
  }

  display() {
    noStroke();
    fill(this.color.r, this.color.g, this.color.b);
    circle(this.x, this.y, this.radius*2);
  }

  move() {
    this.x += this.dx;
    this.y += this.dy;

    // pac man logic if fall off screen
    if (this.x - this.radius > windowWidth) {
      this.x = -this.radius;
    }
    else if (this.x + this.radius < 0) {
      this.x = windowWidth + this.radius;
    }
    else if (this.y - this.radius > windowHeight) {
      this.y = -this.radius;
    }
    else if (this.y + this.radius < 0) {
      this.y = windowHeight + this.radius;
    }
  }

  bounceOff(otherBall) {
    let radiiSum = this.radius + otherBall.radius;
    let distanceApart = dist(this.x, this.y, otherBall.x, otherBall.y);

    if (radiiSum >= distanceApart) {
      // we just collided
      let tempX = this.dx;
      let tempY = this.dy;

      this.dx = otherBall.dx;
      this.dy = otherBall.dy;

      otherBall.dx = tempX;
      otherBall.dy = tempY;
    }
  }
}

let ballArray = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
  for (let theBall of ballArray) {
    theBall.move();
    for (let otherBall of ballArray) {
      if (theBall !== otherBall) {
        theBall.bounceOff(otherBall);
      }
    }
    theBall.display();
  }
}

function mousePressed() {
  let someBall = new Ball(mouseX, mouseY);
  ballArray.push(someBall);
}