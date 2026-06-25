const quizData = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Tech Machine Learning",
            "Home Tool Markup Language",
            "Hyperlink Text Management"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        answers: ["Python", "Java", "CSS", "C++"],
        correct: 2
    },
    {
        question: "Which language runs in the browser?",
        answers: ["Java", "C", "Python", "JavaScript"],
        correct: 3
    },
    {
        question: "Which tag is used for a paragraph?",
        answers: ["<p>", "<h1>", "<div>", "<span>"],
        correct: 0
    },
    {
        question: "Which company developed JavaScript?",
        answers: ["Microsoft", "Netscape", "Google", "Apple"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let timer;
let timeLeft = 15;

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const questionNumber = document.getElementById("question-number");
const progressFill = document.getElementById("progress-fill");

function loadQuestion() {
    clearInterval(timer);

    timeLeft = 15;
    startTimer();

    selectedAnswer = null;

    const currentQuiz = quizData[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${quizData.length}`;

    questionElement.textContent = currentQuiz.question;

    answerButtons.innerHTML = "";

    currentQuiz.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.innerText = answer;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => selectAnswer(button, index));

        answerButtons.appendChild(button);
    });

    updateProgressBar();
}

function selectAnswer(button, index) {
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(btn => btn.classList.remove("selected"));

    button.classList.add("selected");

    selectedAnswer = index;
}

function startTimer() {
    timerElement.textContent = `Time Left: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;

        timerElement.textContent = `Time Left: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function nextQuestion() {

    if (selectedAnswer !== null) {
        if (
            selectedAnswer ===
            quizData[currentQuestion].correct
        ) {
            score++;
            scoreElement.textContent = score;
        }
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function previousQuestion() {

    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function updateProgressBar() {
    const progress =
        ((currentQuestion + 1) / quizData.length) * 100;

    progressFill.style.width = progress + "%";
}

function showResult() {
    clearInterval(timer);

    document.querySelector(".quiz-container").innerHTML = `
        <h1>Quiz Completed!</h1>

        <h2>Your Score: ${score} / ${quizData.length}</h2>

        <p>
            Percentage:
            ${((score / quizData.length) * 100).toFixed(0)}%
        </p>

        <button onclick="location.reload()">
            Restart Quiz
        </button>
    `;
}

nextBtn.addEventListener("click", nextQuestion);
prevBtn.addEventListener("click", previousQuestion);

loadQuestion();