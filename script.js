const questions = [
    {
        question: "What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "OS"],
        answer: "Markup Language"
    },
    {
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Computer Style System", "Color Style Sheet", "None"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which language is used for web interactivity?",
        options: ["Python", "Java", "JavaScript", "C++"],
        answer: "JavaScript"
    },
    {
        question: "Which tag is used for heading?",
        options: ["<p>", "<h1>", "<div>", "<span>"],
        answer: "<h1>"
    }
];

let current = 0;
let score = 0;

function loadQuestion() {
    let q = questions[current];

    document.getElementById("question").innerText = q.question;

    let optionsBox = document.getElementById("options");
    optionsBox.innerHTML = "";

    q.options.forEach(opt => {
        let btn = document.createElement("div");
        btn.classList.add("option");
        btn.innerText = opt;

        btn.onclick = () => selectAnswer(btn, opt);
        optionsBox.appendChild(btn);
    });
}

function selectAnswer(btn, selected) {
    let correct = questions[current].answer;

    let options = document.querySelectorAll(".option");

    options.forEach(o => {
        o.style.pointerEvents = "none";

        if (o.innerText === correct) {
            o.classList.add("correct");
        } else if (o.innerText === selected) {
            o.classList.add("wrong");
        }
    });

    if (selected === correct) {
        score++;
    }
}

function nextQuestion() {
    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-box").innerHTML = `
        <h2>Quiz Completed 🎉</h2>
        <h3>Your Score: ${score} / ${questions.length}</h3>
        <button onclick="location.reload()">Restart</button>
    `;
}

loadQuestion();