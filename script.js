/*
const Data = [
{
    question: "What does HTML stands for ?",
    a: "Hyper Text Markup Language", 
    b:  "Hot Mail", 
    c:  "How to Make Links", 
    d:  "Home Tool Markup Language",
    correct: "a",
},
{
   question:  "Which language is used for styling web pages?",
    a:  "HTML",
    b:  "JQuery",
    c:  "CSS",
    d:  "XML",
    correct: "c",
},
{
   question: "Which is not a JavaScript Framework?",
    a:  "Python Script",
    b:  "React",
    c:  "Angular",
    d:  "Vue",
    correct: "a",
},
{
    question: "What does CSS stands for ?",
    a:  "Computer Style Sheet",
    b:  "Cascading Style Sheet",
    c:  "Computer Sheet Style",
    d:  "Cascading Shading Sheet", 
    correct: "b",
}
];

    const option1 = document.getElementById("option1");
    const option2 = document.getElementById("option2");
    const option3 = document.getElementById("option3");
    const option4 = document.getElementById("option4");
    const question = document.querySelector("h3");
    let nextBtn = document.getElementById("btn-next");
    let prevBtn = document.getElementById("btn-prev");

    const quiz = document.getElementById("quiz");
    const answers = document.querySelectorAll(".answer");

    let initialQuize = 0;
    let score = 0;

    loadQuize();
    function loadQuize() {
        uncheckAnswers();
        let nextOption = Data[initialQuize];
        question.innerText = nextOption.question;
        option1.innerText = nextOption.a;
        option2.innerText = nextOption.b;
        option3.innerText = nextOption.c;
        option4.innerText = nextOption.d;
        nextBtn.addEventListener("click", nextQuestion);
        prevBtn.addEventListener("click", previousQuestion);
}

    function nextQuestion() {
        const answer = getValue();
        if (answer) {
            if (answer === Data[initialQuize].correct) {
                score++;
            }
            initialQuize++;
            if (initialQuize < Data.length) {
                loadQuize();
            } else if (score === Data.length) {
                quiz.innerHTML =  `
            <h1>Quiz Completed <br/>Congratulations 🎉</h1>
            <h3>You scored ${score} / ${Data.length}</h3>`;
            } else {
                quiz.innerHTML = `<h1> You scored ${score}/${Data.length}`;
            }
        }
    }

    function previousQuestion() {
        if (initialQuize.valueOf() === 0) {
            alert("Can't go back anymore");
        } else {
            initialQuize--;
            loadQuize();
        }
      
    }

    function getValue() {
        let value = undefined;
        answers.forEach((answer) => {
            if (answer.checked) {
                value = answer.id;
            }
        });
        return value;
    }
 
    function uncheckAnswers() {
    answers.forEach(answer => {
        answer.checked = false;
    });
} */
const Data = [
    {
        question: "What does HTML stands for ?",
        a: "Hyper Text Markup Language",
        b: "Hot Mail",
        c: "How to Make Links",
        d: "Home Tool Markup Language",
        correct: "a",
    },
    {
        question: "Which language is used for styling web pages?",
        a: "HTML",
        b: "JQuery",
        c: "CSS",
        d: "XML",
        correct: "c",
    },
    {
        question: "Which is not a JavaScript Framework?",
        a: "Python Script",
        b: "React",
        c: "Angular",
        d: "Vue",
        correct: "a",
    },
    {
        question: "What does CSS stands for ?",
        a: "Computer Style Sheet",
        b: "Cascading Style Sheet",
        c: "Computer Sheet Style",
        d: "Cascading Shading Sheet",
        correct: "b",
    }
];

const optionEls = [
    document.getElementById("option1"),
    document.getElementById("option2"),
    document.getElementById("option3"),
    document.getElementById("option4"),
];

const answers = document.querySelectorAll(".answer");
const questionEl = document.querySelector("h3");
const nextBtn = document.getElementById("btn-next");
const prevBtn = document.getElementById("btn-prev");
const quiz = document.getElementById("quiz");
const progressBar = document.getElementById("progress-bar");

let currentIndex = 0;
let score = 0;
let userAnswers = new Array(Data.length).fill(null);

// Load first question
loadQuiz();

// Enable next when an answer is selected
answers.forEach(answer => {
    answer.addEventListener("change", () => {
        nextBtn.disabled = false;
        userAnswers[currentIndex] = answer.id;
    });
});

nextBtn.addEventListener("click", nextQuestion);
prevBtn.addEventListener("click", previousQuestion);

function loadQuiz() {
    const q = Data[currentIndex];
    questionEl.innerText = q.question;
    optionEls[0].innerText = q.a;
    optionEls[1].innerText = q.b;
    optionEls[2].innerText = q.c;
    optionEls[3].innerText = q.d;

    answers.forEach(a => a.checked = false);

    if (userAnswers[currentIndex]) {
        document.getElementById(userAnswers[currentIndex]).checked = true;
        nextBtn.disabled = false;
    } else {
        nextBtn.disabled = true;
    }

    updateProgress();
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < Data.length) {
        loadQuiz();
    } else {
        showResult();
    }
}

function previousQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuiz();
    }
}

function updateProgress() {
    const percent = ((currentIndex + 1) / Data.length) * 100;
    progressBar.style.width = percent + "%";
}

function showResult() {
    score = 0;
    userAnswers.forEach((ans, index) => {
        if (ans === Data[index].correct) score++;
    });

    quiz.innerHTML = `
        <div class="result">
            <h1>Quiz Completed 🎉</h1>
            <h3>Your Score: ${score} / ${Data.length}</h3>
            <p>${score >= Data.length / 2 ? "Great job! 🚀" : "Keep practicing 💪"}</p>
            <button onclick="restartQuiz()">Restart Quiz</button>
        </div>
    `;
}

function restartQuiz() {
    currentIndex = 0;
    score = 0;
    userAnswers.fill(null);
    location.reload();
}
