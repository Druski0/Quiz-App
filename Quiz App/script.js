// Quiz questions data
const quizData = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        correct: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
        correct: "Cascading Style Sheets"
    },
    {
        question: "What does HTML stand for?",
        options: ["Hypertext Markup Language", "Hypertext Markdown Language", "Hyperloop Machine Language", "Helicopters Terminals Motorboats"],
        correct: "Hypertext Markup Language"
    },
    {
        question: "What year was JavaScript launched?",
        options: ["1996", "1995", "1994", "None of the above"],
        correct: "1995"
    },
    {
        question: "Which is not a JavaScript framework?",
        options: ["React", "Django", "Vue", "Angular"],
        correct: "Django"
    }
];

// Track quiz state
let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Get DOM elements
const questionEl = document.getElementById('question-text');
const answerButtonsEl = document.getElementById('answer-buttons');
const progressEl = document.getElementById('progress');
const resultContainer = document.getElementById('result-container');
const finalScoreEl = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

// Start the quiz
function startQuiz() {
    shuffledQuestions = [...quizData].sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add('hide');
    document.querySelector('.quiz-container').style.display = 'block';
    loadQuestion();
}

// Load a question
function loadQuestion() {
    resetState();
    let currentQuestion = shuffledQuestions[currentQuestionIndex];
    
    questionEl.innerText = currentQuestion.question;
    progressEl.innerText = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('btn');
        button.addEventListener('click', (e) => selectAnswer(button, currentQuestion.correct));
        answerButtonsEl.appendChild(button);
    });
}

// Clear previous buttons
function resetState() {
    while (answerButtonsEl.firstChild) {
        answerButtonsEl.removeChild(answerButtonsEl.firstChild);
    }
}

// Check answer
function selectAnswer(selectedBtn, correctAnswer) {
    const isCorrect = selectedBtn.innerText === correctAnswer;

    if (isCorrect) {
        score++;
        selectedBtn.classList.add('correct');
    } else {
        selectedBtn.classList.add('wrong');
    }

    // Disable all buttons
    Array.from(answerButtonsEl.children).forEach(button => {
        button.disabled = true;
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Move to next question
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < shuffledQuestions.length) {
            loadQuestion();
        } else {
            showScore();
        }
    }, 1500);
}

// Show final score
function showScore() {
    resetState();
    questionEl.innerText = "🎉 Quiz Complete!";
    progressEl.innerText = "";
    resultContainer.classList.remove('hide');
    
    const percentage = (score / shuffledQuestions.length) * 100;
    let emoji = '🌟';
    
    if (percentage === 100) emoji = '🏆';
    else if (percentage >= 80) emoji = '🌟';
    else if (percentage >= 60) emoji = '👍';
    else if (percentage < 40) emoji = '💪';
    
    finalScoreEl.innerText = `${emoji} You scored ${score} out of ${shuffledQuestions.length}! ${emoji}`;
}

// Restart button
restartBtn.addEventListener('click', startQuiz);

// Start the quiz when page loads
startQuiz();