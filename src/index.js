const messageEl = document.querySelector(".Display_message-js");
const startBtn = document.getElementById("start-btn");
const cardsEl = document.querySelector(".Cards_Display-js");
const sumEl = document.querySelector(".Sum_Display-js");
const drawNewCardBtn = document.getElementById("drawNewCard-btn");
const chipsCountEl = document.querySelector(".PlayerChips_Display-js");
let message = "";
let cards=[];
let sum=0;
let isAlive = true;
let hasBlackJack = false;

let PlayerinFO = {
    name: "Roland",
    chips: 500
}

startBtn.addEventListener("click", startGame);
drawNewCardBtn.addEventListener("click", newCard);

chipsCountEl.textContent = PlayerinFO.name + ": $" + PlayerinFO.chips;

function startGame() {
        cards =[];
        isAlive = true;
        hasBlackJack = false;
        card1 = generateRandomCard();
        card2 = generateRandomCard();
        cards.push(card1,card2);
        sum = cards[0] + cards[1];
        if(PlayerinFO.chips >-100){
             renderGame();
        }else{
            messageEl.textContent = "Baon ka na sa utang tigil na! You don't have enough chips to play.";
        }
       
 
}

function renderGame() {

    sumEl.textContent = "Sum: " + sum;
    cardsEl.textContent ="Cards:  ";
    for(let i=0; i<cards.length; i++){
        cardsEl.textContent +=" "+ cards[i];
    }
    if(cards.length==2){
        PlayerinFO.chips -=25;
    }
        if (sum<=20) {
            message = "Do you want to draw a new card?";
        }else if (sum === 21){
            message = "Wohoo! You've got Blackjack!";
            hasBlackJack = true;
            PlayerinFO.chips += 300;
            chipsCountEl.textContent = PlayerinFO.name + ": $" + PlayerinFO.chips;
        }else {
            message = "You're out of the game!";
            isAlive = false;
        }   
        messageEl.textContent = message;
        chipsCountEl.textContent = PlayerinFO.name + ": $" + PlayerinFO.chips;
        
    }

function newCard() {
    if(cards.length>=2){
        if(isAlive === false || hasBlackJack === true){
            messageEl.textContent = "Game over! Please start a new game.";
            return;
        }else{
            let newCard_card3 = generateRandomCard();
            sum +=newCard_card3;
            cards.push(newCard_card3);
            sumEl.textContent = "Sum: " + sum;
            renderGame();
        }
        
    }else{
        messageEl.textContent = "Start mo muna tanga!";
    }
        
}

function generateRandomCard() {
    let randomNumber = Math.floor(Math.random() * 13) + 1;
    if (randomNumber > 10) {
        return 10;
    } else {
        return randomNumber;
    }
}