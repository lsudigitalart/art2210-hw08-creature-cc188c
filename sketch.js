let makedude = false;
let dude1 = 0;
let dude2 = 0;
let dude3 = 50;


function setup() {
  createCanvas(400, 400);
  // p5 function is camelCase: noStroke()
  noStroke();
}

function draw() {
  background(214, 227, 251);
  translate (width/2, height/2);

  if (makedude){
    drawDude(dude1, dude2, dude3);
  }
}
function drawDude(dudeWidth, dudeHeight, dudeMouth){

    //body
    fill(111,145,200);
    ellipse (0, 0, dudeWidth, dudeHeight);
    ellipse (0, dudeHeight/2, dudeWidth/2, dudeHeight/2);
    
    //belly
    fill(255);
    ellipse (0, dudeHeight/2, dudeWidth/4, dudeHeight/4);

    //ears
    fill(111,145,200);
    ellipse (-dudeWidth/2, 1, dudeWidth/8, dudeHeight/1.5);
    ellipse (dudeWidth/2, 1, dudeWidth/8, dudeHeight/1.5);

    //legs
    fill(111,145,200);
    ellipse (-dudeWidth/6, dudeHeight/1.5, dudeWidth/6, dudeHeight/4);
    ellipse (dudeWidth/6, dudeHeight/1.5, dudeWidth/6, dudeHeight/4);


    //ears2
    fill(255, 182, 193);
    ellipse (-dudeWidth/2, 1, dudeWidth/10, dudeHeight/2);
    ellipse (dudeWidth/2, 1, dudeWidth/10, dudeHeight/2);
    //eyes
    fill(0);
    ellipse (-dudeWidth/4, -dudeHeight/10, 20 );
    ellipse (dudeWidth/4, -dudeHeight/10, 20 );

    //nose
  fill(230,130,117);
  triangle (-dudeMouth/4, dudeHeight/8, dudeMouth/4, dudeHeight/8, 0, dudeHeight/8 + dudeMouth/4);
}


function mousePressed() {
  makedude = true;

  if(mouseX < width/2){
    dude3 = random(25, 50);

  }

  if(mouseX < width/2){
    dude2= random (0, 25);

  }

   dude1= 250

   if(mouseY < height/2){
    dude2 = random(250, 500);

   }

   if (mouseY >height/2) {
    dude2 = random(50, 200);

   }

}
   
