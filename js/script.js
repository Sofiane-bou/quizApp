const params = new URLSearchParams({ limit: "10", categories: "science, geography", difficulties: "easy, medium"});
const questions = [];

async function createQuestions (params) {
    const response = await fetch(`https://the-trivia-api.com/v2/questions?${params}`)

    if (!response.ok) {
        throw new Error(`The Trivia API responded with ${response.status}`);
    }
    const data = await response.json();
    
    for(let i = 0; i < 10; i++) {
        questions[i] = ({
            question: data[i].question.text ,
            answers: randomizeAnswers([
                {text: data[i].correctAnswer, correct: true},
                {text: data[i].incorrectAnswers[0], correct: false},
                {text: data[i].incorrectAnswers[1], correct: false},
                {text: data[i].incorrectAnswers[2], correct: false}
            ])
        });
    }
    console.log("done loading");
}
function randomizeAnswers (questions) {
    const copy = [...questions];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}
const questionElement = document.getElementById("question");
const answerBtns = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz () {
    score = 0;
    currentQuestionIndex = 0;
    nextBtn.innerHTML = "Next";
    showQuestion();
}

function showQuestion () {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML = questionNo + "." + currentQuestion.question;
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.classList.add("btn");
        button.innerHTML = answer.text;
        answerBtns.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click" ,selectAnswer)
    });
}
function resetState () {
    nextBtn.style.display = "none";
    while(answerBtns.firstChild) {
        answerBtns.removeChild(answerBtns.firstChild);
    }
}
function selectAnswer (e) {
    const selectedBtn = e.target;
    const isCorrect = e.target.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerBtns.children).forEach(ele => {
        if (ele.dataset.correct === "true") {
            ele.classList.add("correct");
        }
        ele.disabled = true;
    });
    nextBtn.style.display = "block";
}
nextBtn.addEventListener("click", function (e) {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        handleFirstLoad();
    }
});
function handleNextButton () {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}
function showScore () {
    resetState();
    questionElement.innerHTML = `You score ${score} out of ${questions.length}`
    nextBtn.innerHTML = "Play again";
    nextBtn.style.display = "block";
}

async function handleFirstLoad() {
    await createQuestions();
    startQuiz();
}
handleFirstLoad();