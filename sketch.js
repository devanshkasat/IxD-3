function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  noStroke();
}

function draw() {
  if (mouseIsPressed) {
    let size = random(50, 50);
    let alpha = random(50, 255);
    fill(0, 0, 0, alpha); 
    textSize(size);
    text("-", mouseX, mouseY);
  }
    if (keyIsPressed === true) {
    let size = random(50, 50);
    let alpha = random(50, 255);
    fill(0, 0, 0, alpha); 
    textSize(size);
    text("0", mouseX, mouseY);
  }
  
}