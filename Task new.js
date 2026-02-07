const quizData = [
    {
        question: "What is the capital of India?",
        a: "Mumbai",
        b: "Delhi",
        c: "Chennai",
        d: "Kolkata",
        correct: "b"
    },
    {
        question: "Which language runs in a web browser?",
        a: "Java",
        b: "C",
        c: "Python",
        d: "JavaScript",
        correct: "d"
    },
    {
        question: "What does CSS stand for?",
        a: "Central Style Sheets",
        b: "Cascading Style Sheets",
        c: "Cascading Simple Sheets",
        d: "Creative Style System",
        correct: "b"
    },
    {
        question: "What does HTML stand for?",
        a: "Hyper Text Markup Language",
        b: "High Text Machine Language",
        c: "Hyper Tool Markup Language",
        d: "Home Text Markup Language",
        correct: "a"
    }
    
];

let currentQuiz = 0;
let score = 0;

const questionEl = document.getElementById("question");
const aBtn = document.getElementById("a");
const bBtn = document.getElementById("b");
const cBtn = document.getElementById("c");
const dBtn = document.getElementById("d");
const submitBtn = document.getElementById("submit");

function loadQuiz() {
    deselectAnswers();
    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    aBtn.innerText = currentQuizData.a;
    bBtn.innerText = currentQuizData.b;
    cBtn.innerText = currentQuizData.c;
    dBtn.innerText = currentQuizData.d;
}

function deselectAnswers() {
    aBtn.classList.remove("selected");
    bBtn.classList.remove("selected");
    cBtn.classList.remove("selected");
    dBtn.classList.remove("selected");
}

function getSelected() {
    const buttons = [aBtn, bBtn, cBtn, dBtn];
    for (const btn of buttons) {
        if (btn.classList.contains("selected")) {
            return btn.id;
        }
    }
    return undefined;
}

[aBtn, bBtn, cBtn, dBtn].forEach(btn => {
    btn.addEventListener("click", () => {
        deselectAnswers();
        btn.classList.add("selected");
    });
});

submitBtn.addEventListener("click", () => {
    const answer = getSelected();
    if(answer) {
        if(answer === quizData[currentQuiz].correct) {
            score++;
        }
        currentQuiz++;
        if(currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            document.getElementById("quiz").innerHTML = 
            `<h2>You answered ${score}/${quizData.length} correctly!</h2>`;
        }
    }
});

loadQuiz();
