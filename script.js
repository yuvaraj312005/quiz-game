// Sample questions array (you can add more or fetch from API)
const questions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correct: 2 
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correct: 1
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        correct: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3
    }
];

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];  
// Function to display current question and options
function loadQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById('question').textContent = question.question;
    
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';  // Clear previous options
    
    question.options.forEach((option, index) => {
        const div = document.createElement('div');
        div.className = 'option';
        div.innerHTML = `
            <input type="radio" id="opt${index}" name="answer" value="${index}">
            <label for="opt${index}">${option}</label>
        `;
        optionsContainer.appendChild(div);
    });
    
    // Disable next button initially
    document.getElementById('next-btn').disabled = true;
    
    // Enable next button when user selects an option
    const radios = document.querySelectorAll('input[name="answer"]');
    radios.forEach(radio => {
        radio.addEventListener('change', () => {
            document.getElementById('next-btn').disabled = false;
        });
    });
}

// Function to go to next question
function nextQuestion() {
    // Get user's selected answer
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected) {
        const userAnswer = parseInt(selected.value);
        userAnswers.push(userAnswer);
        
        // Check if correct
        if (userAnswer === questions[currentQuestionIndex].correct) {
            score++;
        }
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showScore();
    }
}

// Function to show final score
function showScore() {
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('score-container').style.display = 'block';
    document.getElementById('score').textContent = score;
}

// Function to restart quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    document.getElementById('question-container').style.display = 'block';
    document.getElementById('score-container').style.display = 'none';
    loadQuestion();
}

// Initialize the quiz on page load
loadQuestion();