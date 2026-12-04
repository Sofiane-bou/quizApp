const params = new URLSearchParams({ limit: "10", categories: "science, geography", difficulties: "easy, medium"});

async function createQuestions (params) {
    const response = await fetch(`https://the-trivia-api.com/v2/questions?${params}`)

    if (!response.ok) {
        throw new Error(`The Trivia API responded with ${response.status}`);
    }
    const data = await response.json();
    
    const questions = [];
    
    for(let i = 0; i < 10; i++) {
        questions.push({
            question: data[i].question.text ,
            answers: randomizeAnswers([
                {text: data[i].correctAnswer, correct: true},
                {text: data[i].incorrectAnswers[0], correct: false},
                {text: data[i].incorrectAnswers[1], correct: false},
                {text: data[i].incorrectAnswers[2], correct: false}
            ])
        });
    }
    console.log(questions);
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


createQuestions();

