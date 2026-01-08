// stegen();
// knockOut();
// goingToBoston();
// stenSaxPase();
// fizzBuzz();
// högtEllerLågt();
// compareWords();
// doublets();

// Stegen
function stegen() {
    let goal = 1;
    let throws = 0;

    while(goal < 7) {
        let dice = throwDice();
        console.log(`Du kastade ${dice}`);
        
        throws++;
        if(dice === goal) {
            console.log('Träff!');
            goal++;
        }
    }
    console.log(`Ditt resultat blev ${throws} kast!`);
    
}

// Denna kan vi nu återanvända i resterande spel
function throwDice(min, max) {
    return Math.floor(Math.random() * max + min);
}


// Knock Out
function knockOut() {
    let knockoutNumber = getKnouckOutNumber();
    let goalNumber = getGoalNumber();
    let sum = 0;
    let throws = 0;

    while(sum < goalNumber) {
        alert(`Nuvarande resultat: ${sum}. Antal gjorda kast: ${throws}. Ditt knockout-nummer är: ${knockoutNumber}. Din målsiffra är: ${goalNumber}. Kasta!`);
        let roundSum = throwDice(1, 6) + throwDice(1, 6);
        throws++;
                
        if(roundSum !== knockoutNumber) {
            alert(`Snyggt! Du kastade ${roundSum}!`)
            sum += roundSum
        } else {
            alert(`Ajdå! Du kastade ${roundSum} vilket är ditt knockout-nummer. Minuspoäng...`);
            if((sum - roundSum) < 0) {
                sum = 0;
            } else {
                sum -= roundSum;
            }
        }
    }
    alert(`Du vann! Resultat: ${sum}. Antal gjorda kast: ${throws}. Ditt knockout-nummer är: ${knockoutNumber}. Din målsiffra är: ${goalNumber}!`);
}

function getKnouckOutNumber() {
    let correctInput = false;
    while(!correctInput) {
        const userInput = Number(prompt('Ange ditt knockout-nummer (6, 7, 8 eller 9)'));
        if(isNaN(userInput)) {
            alert('Inget nummer');
        } else if(userInput < 6 || userInput > 9) {
            alert('Ditt nummer måste vara mellan 6-9!');
        } else {
            alert(`Du valde ${userInput} som ditt knockout-nummer`);
            correctInput = true;
            return userInput;
        }
    }
}

function getGoalNumber() {
    let correctInput = false;
    while(!correctInput) {
        const userInput = Number(prompt('Ange målsiffra (minst 25)'));
        if(isNaN(userInput)) {
            alert('Inget nummer')
        } else if(userInput < 25) {
            alert('Din mål siffra måste vara minst 25');
        } else {
            correctInput = true;
            alert(`Du valde ${userInput} som din målsiffra`);
            return userInput;
        }
    }
}

// Going to Boston
function goingToBoston() {
    let playerOne = gameRound(0);
    let playerTwo = gameRound(0);

    if(playerOne > playerTwo) {
        alert(`Spelare 1 vann med ${playerOne} poäng mot Spelare 2:s ${playerTwo} poäng!`);
    } else if(playerTwo > playerOne) {
        alert(`Spelare 2 vann med ${playerTwo} poäng mot Spelare 1:s ${playerOne} poäng!`);
    } else {
        alert(`Oavgjort! Båda spelarna fick ${playerOne} poäng!`);
    }
}

function gameRound(playerScore) {
    // Runda 1
    let dice1 = throwDice(1, 6);
    let dice2 = throwDice(1, 6);
    let dice3 = throwDice(1, 6);

    playerScore += Math.max(dice1, dice2, dice3);
    
    // Runda 2
    dice1 = throwDice(1, 6);
    dice2 = throwDice(1, 6);
    
    playerScore += Math.max(dice1, dice2);
    
    // Runda 3
    dice1 = throwDice(1, 6);
    playerScore += dice1;
    
    return playerScore;
}

// Sten, sax, påse
function stenSaxPase() {
    let playerScore = 0;
    let compScore = 0;
    let choices = ['rock', 'paper', 'scissors'];

    while(!isGameOver(playerScore, compScore)) {
        let playerHand = getPlayerHand(choices);
        let compHand = getComputerHand(choices);

        if(
            (playerHand === 'rock' && compHand === 'scissors')
            || (playerHand === 'paper' && compHand === 'rock')
            || (playerHand === 'scissors' && compHand === 'paper')
        ) {
            playerScore++;
        } else if(
            (playerHand === 'rock' && compHand === 'paper')
            || (playerHand === 'paper' && compHand === 'scissors')
            || (playerHand === 'scissors' && compHand === 'rock')
        ) {
            compScore++;
        }
        alert(`Användaren valde ${playerHand} mot datorns ${compHand}. Resultatet är nu: ${playerScore} - ${compScore}`);
    }

    if(playerScore === 3) {
        alert('Grattis du vann!');
    } else {
        alert('Du suger!');
    }
}

function getPlayerHand(choices) {
    let correctInput = false;
    while(!correctInput) {
        let playerHand = prompt('Ange rock, paper eller scissors');
        if(choices.includes(playerHand)) {
            correctInput = true;
            return playerHand;
        }
        else {
            alert('Du får bara ange godkända alternativ bitch');
        }
    }
}

function getComputerHand(choices) {
    return choices[Math.floor(Math.random() * 3)];
}

function isGameOver(playerScore, compScore) {
    return playerScore === 3 || compScore === 3;
}

// FizzBuzz
function fizzBuzz() {
    for(let i = 1; i <= 100; i++) {
        console.log(i);
        if(i % 3 === 0 && i % 5 === 0) {
            console.log('FizzBuzz');
        } else if(i % 3 === 0) {
            console.log('Fizz');
        } else if(i % 5 === 0) {
            console.log('Buzz');            
        } 
    }
}

// Högt eller lågt?
function högtEllerLågt() {
    let secretNumber = throwDice(1, 100);
    let guess = prompt('Gissa ett tal mellan 1 och 100');
    let guesses = 0;
    while(guess != secretNumber) {
        guesses++;
        if(guess < secretNumber) {
            alert('För lågt!');
        } else {
            alert('För högt!');
        }
        guess = prompt('Gissa igen!');
    }
    alert(`Rätt! Det hemliga talet var ${secretNumber}. Du klarade det på ${guesses} gissningar!`);
}

// Jämför ord
function compareWords() {
    // Fråga användaren efter två ord, och kontrollera därefter hur många bokstäver som förekommer på samma plats i båda orden.
    let word1 = prompt('Ange det första ordet:');
    let word2 = prompt('Ange det andra ordet:');
    let minLength = Math.min(word1.length, word2.length);
    let samePositionCount = 0;
    for(let i = 0; i < minLength; i++) {
        if(word1[i] === word2[i]) {
            samePositionCount++;
        }
    }
    alert(`Antal bokstäver på samma plats: ${samePositionCount}`);
}

// Doublets
function doublets() {
    // Skapa ett spel där användaren ska gissa ett ord genom att byta ut en bokstav i taget. Efter varje gissning ska programmet tala om hur många bokstäver som är rätt placerade.
    let dictionary = ['four', 'foul', 'fool', 'foot', 'fort', 'fore', 'fire', 'five'];
    let startWord = 'four';
    let endWord = 'five';
    let currentWord = startWord;
    let attempts = 0;
    alert(`Välkommen till Doublets! Ditt mål är att förvandla ordet "${startWord}" till "${endWord}" genom att byta ut en bokstav i taget.`);
    while(currentWord !== endWord) {
        let guess = prompt(`Nuvarande ord är "${currentWord}". Ange ditt nästa ord:`);
        if(!dictionary.includes(guess)) {
            alert('Ordet finns inte i ordlistan. Försök igen.');
        } else if(guess.length !== currentWord.length) {
            alert('Ordet måste ha samma längd som nuvarande ord. Försök igen.');
        } else if(!isOneLetterDifferent(currentWord, guess)) {
            alert('Ordet måste skilja sig med exakt en bokstav. Försök igen.');
        } else {
            currentWord = guess;
            attempts++;
            alert(`Bra jobbat!`);
        }
    }
    alert(`Grattis! Du förvandlade "${startWord}" till "${endWord}" på ${attempts} försök.`);
}

function isOneLetterDifferent(word1, word2) {
    let differenceCount = 0;
    for(let i = 0; i < word1.length; i++) {
        if(word1[i] !== word2[i]) {
            differenceCount++;
        }
    }
    return differenceCount === 1;
}