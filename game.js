var buttonColors = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userPattern = [];
var level = 0;
var gameStarted = false;


$(document).keypress(function() {
    console.log(this);  
    if(!(gameStarted)){
        gameStarted = true;
        newSequence();
    }
})

$(".btn").click(function() {
    var color = $(this).attr("id");

    soundPress(color);
    animatePress(color);

    userPattern.push(color);
    checkPattern();

});


function checkPattern(){
    if (userPattern[userPattern.length - 1] === gamePattern[userPattern.length - 1]){
        if (userPattern.length === gamePattern.length){
            setTimeout(newSequence(), 200);
        }
    }else {
        endGame();
    }
}


function newSequence(){
    newLvl();
    var randomChosenColor = buttonColors[Math.floor(Math.random() * 4)];
    gamePattern.push(randomChosenColor);
    $("#" + randomChosenColor).animate({opacity: 0}).delay(100).animate({opacity: 1});
    userPattern = []
    soundPress(randomChosenColor);
}


function soundPress(currentColor){
    var audio = new Audio("sounds/" + currentColor + ".mp3");
    audio.play();
}

function animatePress(currentColor) {
  $("#" + currentColor).addClass("pressed");
  setTimeout(function () {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}

function newLvl(){
    level++;
    $("#level-title").text(level);
}


function endGame(){
    gamePattern = [];
    level = 0;
    gameStarted = false;
    $("#level-title").text("Game Over, Press Any Key to Restart");
    soundPress("wrong");
    $('body').addClass("game-over");
  setTimeout(function () {
    $('body').removeClass("game-over");
  }, 500);
}


