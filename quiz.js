// Quiz Data
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlink and Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which of the following is used for styling web pages?",
        options: [
            "HTML",
            "JavaScript",
            "CSS",
            "Python"
        ],
        correct: 2
    },
    {
        question: "What is React primarily used for?",
        options: [
            "Database management",
            "Server-side programming",
            "Building user interfaces",
            "Network security"
        ],
        correct: 2
    },
    {
        question: "Which database is commonly used with Node.js applications?",
        options: [
            "MySQL",
            "MongoDB",
            "PostgreSQL",
            "All of the above"
        ],
        correct: 3
    },
    {
        question: "What does API stand for?",
        options: [
            "Application Programming Interface",
            "Advanced Programming Integration",
            "Automated Program Interaction",
            "Application Process Integration"
        ],
        correct: 0
    }
];

// Quiz State
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let quizActive = false;
let selectedOptionIndex = -1;

// DOM Elements
const quizIntro = document.getElementById('quiz-intro');
const quizContent = document.getElementById('quiz-content');
const quizResults = document.getElementById('quiz-results');
const startQuizBtn = document.getElementById('start-quiz');
const nextQuestionBtn = document.getElementById('next-question');
const submitAnswerBtn = document.getElementById('submit-answer');
const restartQuizBtn = document.getElementById('restart-quiz');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCounter = document.getElementById('question-counter');
const progressFill = document.getElementById('progress-fill');
const finalScore = document.getElementById('final-score');
const scoreMessage = document.getElementById('score-message');

// Event Listeners
startQuizBtn.addEventListener('click', startQuiz);
nextQuestionBtn.addEventListener('click', nextQuestion);
submitAnswerBtn.addEventListener('click', submitAnswer);
restartQuizBtn.addEventListener('click', restartQuiz);

// Start Quiz Function
function startQuiz() {
    quizActive = true;
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    
    // Hide intro and show quiz content
    quizIntro.style.display = 'none';
    quizContent.style.display = 'block';
    quizResults.style.display = 'none';
    
    // Display first question
    displayQuestion();
}

// Display Question Function
function displayQuestion() {
    const question = quizQuestions[currentQuestion];
    
    // Update question text
    questionText.textContent = question.question;
    
    // Update progress
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    progressFill.style.width = progress + '%';
    questionCounter.textContent = `${currentQuestion + 1}/${quizQuestions.length}`;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const optionButton = document.createElement('button');
        optionButton.className = 'option-button';
        optionButton.textContent = option;
        optionButton.addEventListener('click', () => selectOption(index, optionButton));
        optionsContainer.appendChild(optionButton);
    });
    
    // Hide buttons and reset selection
    nextQuestionBtn.style.display = 'none';
    submitAnswerBtn.style.display = 'none';
    selectedOptionIndex = -1;
    
    // Add animation
    questionText.style.opacity = '0';
    optionsContainer.style.opacity = '0';
    
    setTimeout(() => {
        questionText.style.opacity = '1';
        questionText.style.transition = 'opacity 0.5s ease';
        optionsContainer.style.opacity = '1';
        optionsContainer.style.transition = 'opacity 0.5s ease';
    }, 100);
}

// Select Option Function
function selectOption(selectedIndex, selectedButton) {
    selectedOptionIndex = selectedIndex;
    
    // Remove previous selections
    const allOptions = document.querySelectorAll('.option-button');
    allOptions.forEach(button => {
        button.classList.remove('selected');
    });
    
    // Mark current selection
    selectedButton.classList.add('selected');
    
    // Show submit button
    submitAnswerBtn.style.display = 'block';
    submitAnswerBtn.style.animation = 'bounceIn 0.5s ease-out';
}

// Submit Answer Function
function submitAnswer() {
    if (selectedOptionIndex === -1) return;
    
    const question = quizQuestions[currentQuestion];
    const isCorrect = selectedOptionIndex === question.correct;
    
    // Store user answer
    userAnswers[currentQuestion] = selectedOptionIndex;
    
    // Disable all option buttons
    const allOptions = document.querySelectorAll('.option-button');
    allOptions.forEach(button => {
        button.disabled = true;
        button.style.cursor = 'not-allowed';
    });
    
    // Show correct answer and user selection
    allOptions.forEach((button, index) => {
        if (index === question.correct) {
            button.classList.add('correct');
        } else if (index === selectedOptionIndex && !isCorrect) {
            button.classList.add('incorrect');
        }
    });
    
    // Update score
    if (isCorrect) {
        score++;
        // Add success animation
        const selectedButton = allOptions[selectedOptionIndex];
        selectedButton.style.transform = 'scale(1.05)';
        setTimeout(() => {
            selectedButton.style.transform = 'scale(1)';
        }, 200);
    } else {
        // Add error animation
        const selectedButton = allOptions[selectedOptionIndex];
        selectedButton.style.animation = 'shake 0.5s ease-in-out';
    }
    
    // Hide submit button and show next button
    submitAnswerBtn.style.display = 'none';
    
    setTimeout(() => {
        if (currentQuestion < quizQuestions.length - 1) {
            nextQuestionBtn.style.display = 'block';
            nextQuestionBtn.innerHTML = '<i class="fas fa-arrow-right"></i> Next Question';
        } else {
            nextQuestionBtn.style.display = 'block';
            nextQuestionBtn.innerHTML = '<i class="fas fa-trophy"></i> View Results';
        }
        nextQuestionBtn.style.animation = 'bounceIn 0.5s ease-out';
    }, 1000);
}

// Next Question Function
function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        showResults();
    }
}

// Show Results Function
function showResults() {
    quizContent.style.display = 'none';
    quizResults.style.display = 'block';
    
    // Calculate and display score
    const percentage = Math.round((score / quizQuestions.length) * 100);
    finalScore.textContent = `${score}/${quizQuestions.length}`;
    
    // Animate score circle
    const scoreCircle = document.querySelector('.score-circle');
    scoreCircle.style.background = getScoreColor(percentage);
    scoreCircle.style.animation = 'pulse 0.5s ease-in-out';
    
    // Set score message
    let message = '';
    if (percentage >= 80) {
        message = 'Excellent! You have a strong understanding of programming concepts.';
    } else if (percentage >= 60) {
        message = 'Good job! You have a solid foundation in programming.';
    } else if (percentage >= 40) {
        message = 'Not bad! Keep learning and practicing to improve your skills.';
    } else {
        message = 'Keep studying! There\'s always room for improvement in programming.';
    }
    
    scoreMessage.textContent = message;
    
    // Add confetti effect for high scores
    if (percentage >= 80) {
        createConfetti();
        // Trigger custom event for screen shake
        document.dispatchEvent(new CustomEvent('quizCompleted'));
    }
}

// Get Score Color Function
function getScoreColor(percentage) {
    if (percentage >= 80) {
        return 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';
    } else if (percentage >= 60) {
        return 'linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)';
    } else {
        return 'linear-gradient(135deg, #dc3545 0%, #e83e8c 100%)';
    }
}

// Restart Quiz Function
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    quizActive = false;
    
    // Show intro and hide other sections
    quizIntro.style.display = 'block';
    quizContent.style.display = 'none';
    quizResults.style.display = 'none';
    
    // Reset progress
    progressFill.style.width = '0%';
}

// Create Confetti Effect
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd'];
    const confettiContainer = document.createElement('div');
    confettiContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 10000;
    `;
    
    document.body.appendChild(confettiContainer);
    
    // Create confetti pieces
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 3 + 2;
        const opacity = Math.random() * 0.7 + 0.3;
        
        confetti.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: ${color};
            left: ${left}%;
            top: -10px;
            opacity: ${opacity};
            animation: confettiFall ${animationDuration}s linear forwards;
            transform: rotate(${Math.random() * 360}deg);
        `;
        
        confettiContainer.appendChild(confetti);
    }
    
    // Remove confetti after animation
    setTimeout(() => {
        document.body.removeChild(confettiContainer);
    }, 5000);
}

// Add confetti animation CSS
const confettiStyles = document.createElement('style');
confettiStyles.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(confettiStyles);

// Quiz Analytics (Track user performance)
function trackQuizPerformance() {
    const analytics = {
        totalQuestions: quizQuestions.length,
        correctAnswers: score,
        percentage: Math.round((score / quizQuestions.length) * 100),
        timeSpent: Date.now() - quizStartTime,
        answers: userAnswers
    };
    
    // Store in localStorage for portfolio demonstration
    localStorage.setItem('quizAnalytics', JSON.stringify(analytics));
    
    return analytics;
}

// Quiz start time tracking
let quizStartTime = 0;

// Update start quiz to track time
startQuizBtn.addEventListener('click', () => {
    quizStartTime = Date.now();
});

// Update show results to track performance
const originalShowResults = showResults;
showResults = function() {
    trackQuizPerformance();
    originalShowResults();
};

// Add keyboard navigation for quiz
document.addEventListener('keydown', (e) => {
    if (!quizActive) return;
    
    // Number keys 1-4 for selecting options
    if (e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        const optionButtons = document.querySelectorAll('.option-button');
        if (optionButtons[optionIndex] && !optionButtons[optionIndex].disabled) {
            optionButtons[optionIndex].click();
        }
    }
    
    // Enter key for next question
    if (e.key === 'Enter' && nextQuestionBtn.style.display === 'block') {
        nextQuestionBtn.click();
    }
    
    // Escape key to restart quiz
    if (e.key === 'Escape') {
        if (confirm('Are you sure you want to restart the quiz?')) {
            restartQuiz();
        }
    }
});

// Add quiz instructions
function showQuizInstructions() {
    const instructions = document.createElement('div');
    instructions.className = 'quiz-instructions';
    instructions.innerHTML = `
        <h4>Quiz Instructions:</h4>
        <ul>
            <li>Use number keys 1-4 to select answers</li>
            <li>Press Enter to go to the next question</li>
            <li>Press Escape to restart the quiz</li>
            <li>Click on any option to select it</li>
        </ul>
    `;
    
    instructions.style.cssText = `
        background: #f8f9fa;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        font-size: 0.9rem;
        color: #555;
    `;
    
    quizIntro.insertBefore(instructions, startQuizBtn);
}

// Initialize quiz instructions
document.addEventListener('DOMContentLoaded', () => {
    showQuizInstructions();
});
