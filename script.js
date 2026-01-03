const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Mark Language", "None"],
        answer: 0
    },
    {
        question: "Which language is used for styling?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!-- -->", "**"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 60;
let timer;

function startGame() {
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("quizScreen").classList.remove("hidden");

    score = 0;
    currentQuestion = 0;
    timeLeft = 60;

    document.getElementById("score").innerText = score;
    document.getElementById("time").innerText = timeLeft;

    startTimer();
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestion >= questions.length) {
        endGame();
        return;
    }

    const q = questions[currentQuestion];
    document.getElementById("questionText").innerText = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    for (let i = 0; i < q.options.length; i++) {
        const btn = document.createElement("button");
        btn.innerText = q.options[i];
        btn.onclick = function () {
            checkAnswer(i);
        };
        optionsDiv.appendChild(btn);
    }
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].answer) {
        score += 10;
    } else {
        score -= 5;
    }

    document.getElementById("score").innerText = score;
    currentQuestion++;
    loadQuestion();
}

function startTimer() {
    timer = setInterval(function () {
        timeLeft--;
        document.getElementById("time").innerText = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    clearInterval(timer);
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("gameOverScreen").classList.remove("hidden");
    document.getElementById("finalScore").innerText = score;
}

function restartGame() {
    document.getElementById("gameOverScreen").classList.add("hidden");
    document.getElementById("startScreen").classList.remove("hidden");
}