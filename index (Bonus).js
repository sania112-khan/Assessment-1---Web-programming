// RGB Colour Guessing Game - Simple Version

// Starting values
let lives = 3;
let score = 0;

// Get HTML elements
const rgbText = document.getElementById("rgbValue");
const message = document.getElementById("message");
const livesText = document.getElementById("lives");
const scoreText = document.getElementById("score");

const box1 = document.getElementById("box1");
const box2 = document.getElementById("box2");
const box3 = document.getElementById("box3");

const restartBtn = document.getElementById("restart");

// Function to create a random RGB color
function getRandomColor(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);

    return "rgb(" + r + "," + g + "," + b + ")";
}

// Start a new round
function newRound(){

    // Generate three colors
    let color1 = getRandomColor();
    let color2 = getRandomColor();
    let color3 = getRandomColor();

    // Put colors in boxes
    box1.style.background = color1;
    box2.style.background = color2;
    box3.style.background = color3;

    // Pick one correct answer
    let colors = [color1, color2, color3];
    let correct = colors[Math.floor(Math.random()*3)];

    // Show RGB value to guess
    rgbText.innerText = correct;

    // When box1 is clicked
    box1.onclick = function(){
        checkAnswer(color1, correct);
    };

    // When box2 is clicked
    box2.onclick = function(){
        checkAnswer(color2, correct);
    };

    // When box3 is clicked
    box3.onclick = function(){
        checkAnswer(color3, correct);
    };
}

// Function to check answer
function checkAnswer(selected, correct){

    if(selected === correct){
        message.innerText = "Correct!";
        score++;
        scoreText.innerText = score;
        newRound();
    }
    else{
        lives--;
        livesText.innerText = lives;
        message.innerText = "Wrong!";

        if(lives === 0){
            message.innerText = "Game Over! Score: " + score;
        }
    }
}

// Restart button
restartBtn.onclick = function(){
    lives = 3;
    score = 0;
    livesText.innerText = lives;
    scoreText.innerText = score;
    message.innerText = "";
    newRound();
};

// Start game
newRound();