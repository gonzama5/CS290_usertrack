function roll() {
    console.log("Rolling");
    for (let dieNum = 1; dieNum < 6; dieNum++) {
        if (!isLocked(dieNum)) {
            let newVal = Math.floor(Math.random() * 6) + 1;
            setDie(dieNum, newVal);
        }
    }
}

function score() {
    console.log("Scoring");

    //create an array sort it, then turn to string
    let numArr = [];
    for (let dieNum = 1; dieNum < 6; dieNum++) {
        numArr.push(getDieValue(dieNum));
    }
    function compareNumbers(a, b) {
        if (a < b) {
            return -1;
        }
        else if (a > b) {
            return 1;
        }
        return 0;
    }

    numArr.sort(compareNumbers);
    let sortedString = numArr.join('');

    let chanceTotal = chance(sortedString);

    let threeTotal = ThreeKind(sortedString);
    let fourTotal = FourKind(sortedString);
    let fiveTotal = FiveKind(sortedString);

    let numberCount = numbers(numArr);

    let houseCount = fullHouse(sortedString);

    displayScoring(`Chance: ${chanceTotal}

Three of a kind: ${threeTotal}
Four of a kind: ${fourTotal}
Five of a kind: ${fiveTotal}

Ones: ${numberCount[0]}
Twos: ${numberCount[1] * 2}
Threes: ${numberCount[2] * 3}
Fours: ${numberCount[3] * 4}
Fives: ${numberCount[4] * 5}
Sixes: ${numberCount[5] * 6}

Full House: ${houseCount}`);
}

//find a three of a kind
function ThreeKind(input) {
    let three = /(\d)\1\1/;
    let total = 0;
    if (three.test(input)) {
        for (let dieNum = 1; dieNum < 6; dieNum++) {
            total = total + parseInt(getDieValue(dieNum));
        }
    }
    return total
}

//find a four of a kind
function FourKind(input) {
    let four = /(\d)\1\1\1/;
    let total = 0;
    if (four.test(input)) {
        for (let dieNum = 1; dieNum < 6; dieNum++) {
            total = total + parseInt(getDieValue(dieNum));
        }
    }
    return total
}

//find a five of a kind
function FiveKind(input) {
    let five = /(\d)\1\1\1\1/;
    let total = 0;
    if (five.test(input)) {
        for (let dieNum = 1; dieNum < 6; dieNum++) {
            total = total + parseInt(getDieValue(dieNum));
        }
    }
    return total
}

//find score for number's
function numbers(input) {
    let numScore = [0, 0, 0, 0, 0, 0];
    for (let i = 0; i < input.length; i++) {
        let num = input[i];
        numScore[num - 1]++;
    }
    return numScore;
}

function chance(input) {
    let total = 0;
    for (let dieNum = 1; dieNum < 6; dieNum++) {
        total = total + parseInt(getDieValue(dieNum));
    }
    return total;
}

function fullHouse(input) {
    let house_one = /(\d)\1\1(\d)\2/;
    let house_two = /(\d)\1(\d)\2\2/;
    let total = 0;
    if (house_one.test(input) || house_two.test(input)) {
        total = 25;
        let five = /(\d)\1\1\1\1/;
        if (five.test(input)) {
            total = 0;
        }
    }
    return total;
}

function smallStraight(input) {

}

//------------------------------------------------
//YOUR CODE ABOVE
//You may call the functions listed below but should not modify them

//returns the value showing on the given die (1-5)
function getDieValue(dieNumber) {
    let die = document.getElementById('die' + dieNumber);
    return die.textContent;
}

//Changes the given die number (1-5) to the given value (1-6)
function setDie(dieNumber, value) {
    let die = document.getElementById('die' + dieNumber);
    let regex = /\d+/;
    die.className = die.className.replace(regex, value);
    die.innerText = value;
}

//returns true if the given die number (1-5) is in the locked state, false if not
function isLocked(dieNumber) {
    let die = document.getElementById('die' + dieNumber);
    return die.className.indexOf("-fill") != -1;
}

//displays the message in the scoring information textarea
function displayScoring(message) {
    let textarea = document.getElementById('score-report');
    textarea.value = message;
}