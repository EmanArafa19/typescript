var attempts = 0;
var email;

function isValidEmail(email) {
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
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
var numQuestions;
var maxQuestions = 10;
do {
    numQuestions = Number(prompt("How many questions do you want? (Max ".concat(maxQuestions, ")")));
    if (numQuestions > maxQuestions) {
        alert("Maximum allowed questions is ".concat(maxQuestions));
    }
} while (numQuestions > maxQuestions || numQuestions <= 0);
var score = 0;
for (var i = 0; i < numQuestions; i++) {
    var num1 = Math.floor(Math.random() * 10);
    var num2 = Math.floor(Math.random() * 10);
    var operations = ["+", "-", "*"];
    var op = operations[Math.floor(Math.random() * operations.length)];
    var correctAnswer = void 0;
    if (op === "+") {
        correctAnswer = num1 + num2;
    } else if (op === "-") {
        correctAnswer = num1 - num2;
    } else {
        correctAnswer = num1 * num2;
    }
    var userAnswer = Number(prompt("".concat(num1, " ").concat(op, " ").concat(num2, " = ?")));
    if (userAnswer === correctAnswer) {
        score++;
        alert("Correct!");
    } else {
        alert("Wrong! Correct answer is ".concat(correctAnswer));
    }
}
alert("Your final score is: ".concat(score, " / ").concat(numQuestions));