document.addEventListener('DOMContentLoaded', () => {
// 1. БАЗА ДАНИХ (Масив об'єктів)
const questions = [
    {
        question: "Яка планета найближча до Сонця?",
        answers: ["Венера", "Меркурій", "Марс", "Земля"],
        correct: 1
    },
    {
        question: "Скільки континентів на Землі?",
        answers: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "Скільки океанів є на планеті?",
        answers: ["4", "5", "6", "7"],
        correct: 1
    },
    {
        question: "Яка найдовша річка у світі?",
        answers: ["Амазонка", "Дунай", "Ніл", "Дніпро"],
        correct: 0
    },
    {
        question: "Яка планета є найбільшою в Сонячній системі?",
        answers: ["Земля", "Сатурн", "Марс", "Юпітер"],
        correct: 3
    },
    {
        question: "Яка пустеля є найбільшою у світі?",
        answers: ["Сахара", "Гобі", "Антарктична пустеля", "Калахарі"],
        correct: 2
    },
    {
        question: "Яка тварина вважається найбільшою на Землі?",
        answers: ["Африканський слон", "Жираф", "Кашалот", "Синій кит"],
        correct: 3
    },
    {
        question: "Яка рослина виробляє кисень під час фотосинтезу?",
        answers: ["Гриб", "Папороть", "Зелені рослини", "Камінь"],
        correct: 2
    },
    {
        question: "Яка найбільша країна у світі за площею?",
        answers: ["Росія", "Україна", "Польща", "Канада"],
        correct: 0
    },
    {
        question: "Яка найвища гора на Землі?",
        answers: ["Еверест", "Чогорі", "Лхоцзе", "Хом'як"],
        correct: 0
    },
    {
        question: "Яка найвища гора на Землі?",
        answers: ["Кисень", "Азот", "Водень", "Вуглекислий газ"],
        correct: 3
    },
    {
        question: "Яка тварина є найшвидшою на суші?",
        answers: ["Лев", "Кінь", "Гепард", "Тигр"],
        correct: 2
    },
    {
        question: "Яке дерево вважається символом України?",
        answers: ["Береза", "Калина", "Дуб", "Ялина"],
        correct: 1
    },
    {
        question: "Яка тварина є найбільшою наземною твариною?",
        answers: ["Жираф", "Носоріг", "Африканський слон", "Бегемот"],
        correct: 2
    },
    {
        question: "Яке море омиває південне узбережжя України?",
        answers: ["Балтійське", "Середземне", "Азовське", "Чорне"],
        correct: 3
    },
    {
        question: "Який птах є найбільшим у світі?",
        answers: ["Орел", "Лебідь", "Пінгвін", "Страус"],
        correct: 3
    },
    {
        question: "Яка тварина спить узимку?",
        answers: ["Вовк", "Лисиця", "Бурий ведмідь", "Олень"],
        correct: 2
    },
    {
        question: "Яка пора року настає після літа?",
        answers: ["Весна", "Зима", "Осінь", "Літо"],
        correct: 2
    },
    {
        question: "Яка тварина може змінювати колір шкіри для маскування?",
        answers: ["Крокодил", "Лев", "Хамелеон", "Ведмідь"],
        correct: 2
    },
    {
        question: "Яка пташка не вміє літати?",
        answers: ["Голуб", "Горобець", "Ластівка", "Пінгвін"],
        correct: 2
    },
];

const questionText = document.querySelector('#question-text');
const answersContainer = document.querySelector('#answers-container');
const scoreDisplay = document.getElementById("score-display");
const streakDisplay = document.getElementById("streak-display");
const timerDisplay = document.getElementById("timer");
const resultText = document.getElementById("result-text");
const questionProgress = document.getElementById("question-progress");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const playerNameInput = document.getElementById("playerName");
let playerName = "";
let questionIndex = 0;
let score = 0;
let timeLeft = 15;
let interval;
let streak = 0;

function showQuestion(question) {

    answersContainer.innerHTML = '';
    questionText.innerText = question.question;
    questionProgress.innerText =
    "Питання " + (questionIndex + 1) + " з " + questions.length;

    for (let i = 0; i < question.answers.length; i++) {
        const button = document.createElement('button');
        button.innerText = question.answers[i];
        button.classList.add('answer-btn');

        button.addEventListener("click", () => {
            checkAnswer(button, i);
        });

        answersContainer.appendChild(button);
    }

    
}

function checkAnswer(button, answerIndex) {

    if (answerIndex === questions[questionIndex].correct) {
        button.classList.add("correct");
        score++;
        scoreDisplay.innerText = "Бали: " + score;
        streak++;
streakDisplay.innerText = "Серія: " + streak + " 🔥";
    } else {
        button.classList.add("wrong");
        streak = 0;
streakDisplay.innerText = "Серія: 0 🔥";
    }

    const buttons = document.querySelectorAll(".answer-btn");
    buttons.forEach(function(btn) {
        btn.disabled = true;
    });

    setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
    questionIndex++;

    if (questionIndex < questions.length) {
        showQuestion(questions[questionIndex]);
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(interval);
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");
const accuracy = Math.round((score / questions.length) * 100);
   resultText.innerText =
    "Вітаємо, " + playerName + "! Твій результат: " +
    score + " з " + questions.length + " (" + accuracy + "%)";
}
function startTimer() {
    clearInterval(interval);
    timerDisplay.innerText = "Час: " + timeLeft;
    timerDisplay.classList.remove("warning");
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerDisplay.innerText =
        "Час: " + minutes + ":" + (seconds < 10 ? "0" + seconds : seconds);
interval = setInterval(() => {
   timeLeft--;
   minutes = Math.floor(timeLeft / 60);
        seconds = timeLeft % 60;
timerDisplay.innerText =
            "Час: " + minutes + ":" + (seconds < 10 ? "0" + seconds : seconds);

if (timeLeft <= 5) {
    timerDisplay.classList.add("warning");
}

    if (timeLeft <= 0) {
        clearInterval(interval);
        showResult();
    }
}, 1000);
}
function shuffleQuestions() {
    questions.sort(() => Math.random() - 0.5);
}
function startGame() {
    clearInterval(interval);
        playerName = playerNameInput.value.trim();
if (playerName === "") {
    alert("Будь ласка, введіть своє ім'я!");
    return;
}
startScreen.classList.add("hide");
quizScreen.classList.remove("hide");
resultScreen.classList.add("hide");
streak = 0;
streakDisplay.innerText = "Серія: 0 🔥";
shuffleQuestions();

score = 0;
questionIndex = 0;
timeLeft = 120;
startTimer();
scoreDisplay.innerText = "Бали: " + score;

showQuestion(questions[0]);
}
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);
});