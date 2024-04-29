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

    numArr.sort(compareNumbers);
    let sortedString = numArr.join('');

    //get the possible scores
    let chanceTotal = chance();

    let threeTotal = ThreeKind(sortedString);
    let fourTotal = FourKind(sortedString);
    let fiveTotal = FiveKind(sortedString);

    let numberCount = numbers(numArr);

    let houseCount = fullHouse(sortedString);

    let smallCount = smallStraight(numArr);
    let largeCount = largeStraight(sortedString);


    //Display possible scores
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
Full House: ${houseCount}
Small Straight: ${smallCount}
Large Straight: ${largeCount}`);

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

//find a three of a kind
function ThreeKind(string) {
    let three = /(\d)\1\1/;
    let total = 0;
    if (three.test(string)) {
        for (let dieNum = 1; dieNum < 6; dieNum++) {
            total = total + parseInt(getDieValue(dieNum));
        }
    }
    return total
}

//find a four of a kind
function FourKind(string) {
    let four = /(\d)\1\1\1/;
    let total = 0;
    if (four.test(string)) {
        for (let dieNum = 1; dieNum < 6; dieNum++) {
            total = total + parseInt(getDieValue(dieNum));
        }
    }
    return total
}

//find a five of a kind
function FiveKind(string) {
    let five = /(\d)\1\1\1\1/;
    let total = 0;
    if (five.test(string)) {
        for (let dieNum = 1; dieNum < 6; dieNum++) {
            total = total + parseInt(getDieValue(dieNum));
        }
    }
    return total
}

//find score for number's
function numbers(array) {
    let numScore = [0, 0, 0, 0, 0, 0];
    for (let i = 0; i < array.length; i++) {
        let num = array[i];
        numScore[num - 1]++;
    }
    return numScore;
}

//find score for chance
function chance() {
    let total = 0;
    for (let dieNum = 1; dieNum < 6; dieNum++) {
        total = total + parseInt(getDieValue(dieNum));
    }
    return total;
}

//find if there is a fullhouse
function fullHouse(string) {
    let house_one = /(\d)\1\1(\d)\2/;
    let house_two = /(\d)\1(\d)\2\2/;
    let total = 0;
    if (house_one.test(string) || house_two.test(string)) {
        total = 25;
        let five = /(\d)\1\1\1\1/;
        if (five.test(string)) {
            total = 0;
        }
    }
    return total;
}

//find if there is a largestStraight
function largeStraight(string) {
    let largeStraightPattern = /(12345)|(23456)/;
    if (largeStraightPattern.test(string)) {
        return 40;
    } else {
        return 0;
    }
}

//use sorted array, use noRepeats to remove unwanted elements
function smallStraight(array) {
    let arr = noRepeats(array);
    if (arr.length < 4) {
        return 0;
    }
    for (let i = 0; i <= arr.length - 4; i++) {
        if (isConsecutive([arr[i], arr[i + 1]])) {
            return 30;
        }
    }
    return 0;
}

//check if its consecutive
function isConsecutive(input) {
    for (let i = 0; i < input.length - 1; i++) {
        if (input[i + 1] - input[i] !== 1) {
            return false;
        }
    }
    return true;
}

//learned from https://www.youtube.com/watch?v=sQKa_xUL8Iw&ab_channel=CodeCanvas
//creates an object with new Set(input) Set's are made to have unique elements only
//... is responsible for returning the object created by set back to an array.
function noRepeats(array) {
    return [...new Set(array)];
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