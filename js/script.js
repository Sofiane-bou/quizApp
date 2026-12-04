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
            answers: [
                {text: data[i].correctAnswer, correct: true},
                {text: data[i].incorrectAnswers[0], correct: false},
                {text: data[i].incorrectAnswers[1], correct: false},
                {text: data[i].incorrectAnswers[2], correct: false}
            ]
        });
    }
    console.log(questions);
}
const questionElement = document.getElementById("question");
const answerBtns = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next");


createQuestions();

