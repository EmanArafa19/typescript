let attempts: number = 0;
let email: string | null;

function isValidEmail(email: string): boolean {
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

while (attempts < 3) {

    email = prompt("Enter your email:");

    if (email && isValidEmail(email)) {
        break;
    } else {
        attempts++;
        alert("Invalid email. Attempts left: " + (3 - attempts));
    }
}

if (attempts === 3) {
    alert("You exceeded attempts. Page will reload.");
    location.reload();
}

let numQuestions: number;
const maxQuestions: number = 10;

do {
    numQuestions = Number(prompt(`How many questions do you want? (Max ${maxQuestions})`));

    if (numQuestions > maxQuestions) {
        alert(`Maximum allowed questions is ${maxQuestions}`);
    }

} while (numQuestions > maxQuestions || numQuestions <= 0);

let score: number = 0;

for (let i = 0; i < numQuestions; i++) {

    let num1: number = Math.floor(Math.random() * 10);
    let num2: number = Math.floor(Math.random() * 10);

    let operations: string[] = ["+", "-", "*"];
let op: string = operations[Math.floor(Math.random() * operations.length)]!;

    let correctAnswer: number;

    if (op === "+") {
        correctAnswer = num1 + num2;
    } 
    else if (op === "-") {
        correctAnswer = num1 - num2;
    } 
    else {
        correctAnswer = num1 * num2;
    }

    let userAnswer = Number(prompt(`${num1} ${op} ${num2} = ?`));

    if (userAnswer === correctAnswer) {
        score++;
        alert("Correct!");
    } else {
        alert(`Wrong! Correct answer is ${correctAnswer}`);
    }
}

alert(`Your final score is: ${score} / ${numQuestions}`);
