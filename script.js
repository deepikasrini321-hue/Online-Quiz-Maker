const questions = [
{
question: "Which language is used for web page structure?",
answers: [
{text: "HTML", correct: true},
{text: "CSS", correct: false},
{text: "Python", correct: false},
{text: "Java", correct: false}
]
},
{
question: "Which language is used for styling a website?",
answers: [
{text: "HTML", correct: false},
{text: "CSS", correct: true},
{text: "C", correct: false},
{text: "Python", correct: false}
]
},
{
question: "Which language makes a website interactive?",
answers: [
{text: "CSS", correct: false},
{text: "JavaScript", correct: true},
{text: "HTML", correct: false},
{text: "SQL", correct: false}
]
},
{
question: "Who developed Python?",
answers: [
{text: "Dennis Ritchie", correct: false},
{text: "Guido van Rossum", correct: true},
{text: "James Gosling", correct: false},
{text: "Bjarne Stroustrup", correct: false}
]
},
{
question: "Which tag is used to create a hyperlink in HTML?",
answers: [
{text: "&lt;a&gt;", correct: true},
{text: "&lt;p&gt;", correct: false},
{text: "&lt;img&gt;", correct: false},
{text: "&lt;div&gt;", correct: false}
]
}
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
currentQuestionIndex = 0;
score = 0;
nextButton.innerHTML = "Next";
scoreDisplay.innerHTML = "";
showQuestion();
}

function showQuestion(){
resetState();

let currentQuestion = questions[currentQuestionIndex];
questionElement.innerHTML = (currentQuestionIndex + 1) + ". " + currentQuestion.question;

currentQuestion.answers.forEach(answer => {
const button = document.createElement("button");
button.innerHTML = answer.text;
button.classList.add("btn");
answerButtons.appendChild(button);

if(answer.correct){
button.dataset.correct = answer.correct;
}

button.addEventListener("click", selectAnswer);
});
}

function resetState(){
nextButton.style.display = "none";
answerButtons.innerHTML = "";
}

function selectAnswer(e){
const selectedBtn = e.target;
const isCorrect = selectedBtn.dataset.correct === "true";

if(isCorrect){
score++;
selectedBtn.style.background = "green";
}
else{
selectedBtn.style.background = "red";
}

Array.from(answerButtons.children).forEach(button=>{
button.disabled = true;

if(button.dataset.correct === "true"){
button.style.background = "green";
}
});

nextButton.style.display = "block";
}

function showScore(){
resetState();

questionElement.innerHTML = "Quiz Completed!";
scoreDisplay.innerHTML = "Your Score: " + score + " / " + questions.length;

nextButton.innerHTML = "Restart Quiz";
nextButton.style.display = "block";
}

function handleNextButton(){
currentQuestionIndex++;

if(currentQuestionIndex < questions.length){
showQuestion();
}
else{
showScore();
}
}

nextButton.addEventListener("click", ()=>{
if(currentQuestionIndex < questions.length){
handleNextButton();
}
else{
startQuiz();
}
});

startQuiz();