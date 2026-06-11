function setup() {
  createCanvas(800, 500);
  noLoop();
}

function draw() {
  drawSky();
  drawSunset();
  drawHills();
  drawField();
  drawTrees();
}

// FUNÇÕES AUXILIARES

// Céu com degradê de pôr do sol
function drawSky() {
  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(color(255, 102, 102), color(135, 206, 235), inter);
    stroke(c);
    line(0, y, width, y);
  }
}

// Sol no horizonte
function drawSunset() {
  noStroke();
  fill(255, 204, 0);
  ellipse(width / 2, 350, 100, 100);
}

// Colinas ao fundo
function drawHills() {
  fill(34, 139, 34);
  noStroke();
  beginShape();
  vertex(0, 400);
  vertex(150, 300);
  vertex(300, 350);
  vertex(450, 300);
  vertex(600, 350);
  vertex(800, 300);
  vertex(800, 500);
  vertex(0, 500);
  endShape(CLOSE);
}

// Plantação em fileiras
function drawField() {
  let rows = 6;
  let cols = 20;
  let spacingX = width / cols;
  let spacingY = 50;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let x = j * spacingX + (i % 2) * (spacingX / 2);
      let y = 400 + i * spacingY;
      drawPlant(x, y);
    }
  }
}

// Planta individual
function drawPlant(x, y) {
  stroke(0, 100, 0);
  strokeWeight(2);
  line(x, y, x, y - 20); // caule
  fill(34, 139, 34);
  noStroke();
  ellipse(x, y - 25, 10, 20); // folhas
}

// Árvores no fundo
function drawTrees() {
  drawTree(100, 320, 1.5);
  drawTree(700, 330, 1.2);
  drawTree(600, 360, 1);
}

// Função para desenhar árvores
function drawTree(x, y, s) {
  push();
  translate(x, y);
  scale(s);
  // tronco
  fill(139, 69, 19);
  rect(-5, 0, 10, 40);
  // copa
  fill(34, 139, 34);
  ellipse(0, -10, 40, 40);
  ellipse(-10, 0, 35, 35);
  ellipse(10, 0, 35, 35);
  pop();
}