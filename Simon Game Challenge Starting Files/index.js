//store different audio files into variables
var greenSound = new Audio("sounds/green.mp3");
var redSound = new Audio("sounds/red.mp3");
var blueSound = new Audio("sounds/blue.mp3");
var yellowSound = new Audio("sounds/yellow.mp3");
var wrongSound = new Audio("sounds/wrong.mp3");


//Creating game variables
var computerChoices = [];
var level = 0;
var lost = false;
var getRandomButton;
var playerChoice;
var clickNum = 0;

$(document).keypress(function() {
    newComputerChoice();
})





//Button click functions - When a player clicks on them, they play the sound, show the animation, and check if the choice is correct 
$("#green").click(function() {
    playerChoice = 0;
    if (!lost) {
    
        //Play sound and add animation
        playGreen();

        //Check player choice with computer choice for this round
        if (playerChoice === computerChoices[clickNum]) {
            clickNum++;
        }
        else {
            lost = true;
            gameOver();
        }

        if (clickNum == level) {
            newComputerChoice();
        }
    }
    else {
        //Implement lose logic and restart here
        gameOver();
    }
})

$("#red").click(function() {
    playerChoice = 1;
    if (!lost) {
        //Play sound and add animation
        playRed();

        //Check player choice with computer choice for this round
        if (playerChoice === computerChoices[clickNum]) {
            clickNum++;
        }
        else {
            lost = true;
            gameOver();
        }

        if (clickNum == level) {
            newComputerChoice();
        }
    }
    else {
        gameOver();
    }
})

$("#blue").click(function() {
    playerChoice = 2;
    if (!lost) {    
        //Play sound and add animation
        playBlue();

        //Check player choice with computer choice for this round
        if (playerChoice === computerChoices[clickNum]) {
            clickNum++;
        }
        else {
            lost = true;
            gameOver();
        }

        if (clickNum == level) {
            newComputerChoice();
        }
    }
    else {
        gameOver();
    }
})

$("#yellow").click(function() {
    playerChoice = 3;
    if (!lost) {
        //Play sound and add animation
        playYellow();

        //Check player choice with computer choice for this round
        if (playerChoice === computerChoices[clickNum]) {
            clickNum++;
        }
        else {
            lost = true;
            gameOver();
        }

        if (clickNum == level) {
            newComputerChoice();
        }
    }
    else {
        gameOver();
    }
})




//Restart the game when a key is pressed
$(document).keypress(function() {
    if (lost) {
        //Reset game variables
        lost = false;
        for (var i = computerChoices.length; i > 0; i--) {
            computerChoices.pop();
        }
        $("#level-title").text("Level: " + level);
        level = 0;
        newComputerChoice();
        clickNum = 0;
    }
})





//Button play and animation functions
function playGreen() {
    greenSound.play();
    $("#green").addClass("pressed");

    setTimeout(function() {
        $("#green").removeClass("pressed");
    }, 100);
}

function playRed() {
    redSound.play();
    $("#red").addClass("pressed");

    setTimeout(function() {
        $("#red").removeClass("pressed");
    }, 100)
}

function playBlue() {
    blueSound.play();
    $("#blue").addClass("pressed");

    setTimeout(function() {
        $("#blue").removeClass("pressed");
    }, 100)
}

function playYellow() {
    yellowSound.play();
    $("#yellow").addClass("pressed");

    setTimeout(function() {
        $("#yellow").removeClass("pressed");
    }, 100)
}

//Each time the player completes a level, this function is called so the computer picks a new button
function newComputerChoice() {
    level++;
    $("#level-title").text("Level " + (level));
    clickNum = 0;
    //If the level is incresed, computer has to pick a new button, and add it to the array
    getRandomButton = Math.floor(Math.random() * 4);
    computerChoices.push(getRandomButton);
    setTimeout(function() {
        if (getRandomButton === 0) {
            setTimeout(playGreen, 500);
        }
        else if (getRandomButton === 1) {
            setTimeout(playRed, 500);
        }
        else if (getRandomButton === 2) {
            setTimeout(playBlue, 500);
        }
        else {
            setTimeout(playYellow, 500);
        }
    }), 1000;
}

//When the player loses, this function is called to make sure they cannot keep going, and to reset the game
function gameOver() {
    $("body").addClass("game-over");

    wrongSound.play();

    setTimeout(function() {
        $("body").removeClass("game-over");
    }, 200);

    $("#level-title").text("Game Over! Score: " + (level - 1) + ". Press a Key to Restart");

    if (playerChoice === 0) {
            playGreen();
    }
    else if (playerChoice === 1) {
        playRed();
    }
    else if (playerChoice === 2) {
        playBlue();
    }
    else {
        playYellow();
    }
}