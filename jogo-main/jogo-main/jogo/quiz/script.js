// Perguntas do Quiz sobre Dengue
const questions = [
    {
        id: 1,
        question: "Qual é o mosquito transmissor da dengue?",
        options: [
            "Aedes aegypti",
            "Culex pipiens",
            "Anopheles gambiae",
            "Musca domestica"
        ],
        correctAnswer: 0,
        explanation: "O Aedes aegypti é o principal mosquito transmissor da dengue. É um mosquito urbano que se reproduz em água parada."
    },
    {
        id: 2,
        question: "Em qual período do dia o Aedes aegypti é mais ativo?",
        options: [
            "À noite (22h-6h)",
            "De madrugada (3h-5h)",
            "Ao amanhecer e ao entardecer",
            "Apenas ao meio-dia"
        ],
        correctAnswer: 2,
        explanation: "O Aedes aegypti é mais ativo ao amanhecer e ao entardecer, períodos em que busca alimento (sangue)."
    },
    {
        id: 3,
        question: "Qual é o principal local de reprodução do Aedes aegypti?",
        options: [
            "Rios e lagos",
            "Água parada em recipientes (pneus, vasos, caixas d'água)",
            "Poças de lama",
            "Água corrente"
        ],
        correctAnswer: 1,
        explanation: "O Aedes aegypti se reproduz em água parada em recipientes como pneus, vasos de plantas, caixas d'água e garrafas."
    },
    {
        id: 4,
        question: "Quantos sorotipos do vírus da dengue existem?",
        options: [
            "2",
            "3",
            "4",
            "5"
        ],
        correctAnswer: 2,
        explanation: "Existem 4 sorotipos do vírus da dengue: DENV-1, DENV-2, DENV-3 e DENV-4."
    },
    {
        id: 5,
        question: "Qual é o período de incubação da dengue?",
        options: [
            "1-2 dias",
            "3-14 dias",
            "15-30 dias",
            "Mais de 30 dias"
        ],
        correctAnswer: 1,
        explanation: "O período de incubação da dengue é de 3 a 14 dias, sendo em média de 5 a 6 dias."
    },
    {
        id: 6,
        question: "Qual destes NÃO é um sintoma típico da dengue?",
        options: [
            "Febre alta",
            "Dor de cabeça",
            "Tosse seca persistente",
            "Dor nas articulações"
        ],
        correctAnswer: 2,
        explanation: "A tosse seca persistente não é um sintoma típico da dengue. Os sintomas comuns são febre, dor de cabeça, dor muscular e nas articulações."
    },
    {
        id: 7,
        question: "Como se transmite a dengue?",
        options: [
            "Contato direto com pessoa infectada",
            "Pela picada de mosquito Aedes aegypti infectado",
            "Pela água contaminada",
            "Pelo ar"
        ],
        correctAnswer: 1,
        explanation: "A dengue se transmite exclusivamente pela picada do mosquito Aedes aegypti infectado. Não se transmite de pessoa para pessoa."
    },
    {
        id: 8,
        question: "Qual é a melhor forma de prevenir a dengue?",
        options: [
            "Tomar antibióticos regularmente",
            "Eliminar criadouros do mosquito (água parada)",
            "Usar repelente apenas quando sair de casa",
            "Ficar sempre em casa"
        ],
        correctAnswer: 1,
        explanation: "A melhor forma de prevenir a dengue é eliminar os criadouros do mosquito, removendo água parada de recipientes."
    },
    {
        id: 9,
        question: "Qual é a duração média da febre da dengue?",
        options: [
            "1-2 dias",
            "3-5 dias",
            "5-7 dias",
            "Mais de 2 semanas"
        ],
        correctAnswer: 2,
        explanation: "A febre da dengue geralmente dura de 5 a 7 dias, podendo variar de acordo com o sorotipo e a resposta imunológica."
    },
    {
        id: 10,
        question: "O que é dengue hemorrágica?",
        options: [
            "Uma forma leve da dengue",
            "Uma forma grave da dengue com risco de hemorragia",
            "Uma doença diferente transmitida por outro mosquito",
            "Uma complicação que ocorre sempre após dengue"
        ],
        correctAnswer: 1,
        explanation: "Dengue hemorrágica é uma forma grave da dengue que pode ocorrer em reinfecções e apresenta risco de hemorragia e choque."
    }
];

// Estado do jogo
let gameState = {
    currentPage: 'menu', // menu, quiz, results
    currentQuestion: 0,
    score: 0,
    selectedAnswer: null,
    answered: false
};

// Inicializar o jogo
function init() {
    render();
    setupEventListeners();
}

// Renderizar a página atual
function render() {
    const app = document.getElementById('app');
    
    if (gameState.currentPage === 'menu') {
        app.innerHTML = renderMenu();
    } else if (gameState.currentPage === 'quiz') {
        app.innerHTML = renderQuiz();
    } else if (gameState.currentPage === 'results') {
        app.innerHTML = renderResults();
    }
    
    setupEventListeners();
}

// Renderizar menu principal
function renderMenu() {
    return `
        <div class="menu-container">
            <h1>Quiz da Dengue</h1>
            <p>Teste seu conhecimento sobre dengue, transmissão, prevenção e sintomas.</p>
            <p class="subtitle">Um jogo educativo interativo para aprender sobre a dengue de forma divertida!</p>
            <button class="btn" onclick="startQuiz()">Iniciar Jogo</button>
            <div class="features">
                <h3>Sobre o Jogo</h3>
                <ul>
                    <li>10 perguntas sobre dengue</li>
                    <li>Múltiplas escolhas de resposta</li>
                    <li>Explicações detalhadas para cada pergunta</li>
                    <li>Pontuação e feedback final</li>
                    <li>Educação sobre prevenção e sintomas</li>
                </ul>
            </div>
        </div>
    `;
}

// Renderizar quiz
function renderQuiz() {
    const question = questions[gameState.currentQuestion];
    const progress = ((gameState.currentQuestion + 1) / questions.length) * 100;
    
    let optionsHTML = '';
    question.options.forEach((option, index) => {
        let className = 'option';
        
        if (gameState.answered) {
            className += ' disabled';
            if (index === question.correctAnswer) {
                className += ' correct';
            } else if (index === gameState.selectedAnswer && index !== question.correctAnswer) {
                className += ' incorrect';
            }
        } else if (index === gameState.selectedAnswer) {
            className += ' selected';
        }
        
        optionsHTML += `
            <div class="${className}" onclick="selectAnswer(${index})">
                ${option}
            </div>
        `;
    });
    
    let buttonsHTML = '';
    if (!gameState.answered && gameState.selectedAnswer !== null) {
        buttonsHTML = `<button class="btn btn-confirm" onclick="confirmAnswer()">Confirmar</button>`;
    }
    
    if (gameState.answered) {
        buttonsHTML = `
            <div class="explanation show">
                <strong>Explicação:</strong> ${question.explanation}
            </div>
            ${gameState.currentQuestion < questions.length - 1 
                ? `<button class="btn btn-next" onclick="nextQuestion()">Próxima</button>`
                : `<button class="btn btn-next" onclick="finishQuiz()">Ver Resultado</button>`
            }
        `;
    }
    
    return `
        <div class="quiz-container">
            <div class="question-number">Pergunta ${gameState.currentQuestion + 1}/${questions.length}</div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <div class="question">${question.question}</div>
            <div class="options">${optionsHTML}</div>
            <div class="buttons">${buttonsHTML}</div>
        </div>
    `;
}

// Renderizar resultados
function renderResults() {
    const total = questions.length;
    const percentage = Math.round((gameState.score / total) * 100);
    
    let feedbackClass = 'poor';
    let feedbackText = 'Estude mais sobre dengue e tente novamente!';
    
    if (percentage === 100) {
        feedbackClass = 'excellent';
        feedbackText = 'Parabéns! Você é um expert em dengue!';
    } else if (percentage >= 80) {
        feedbackClass = 'excellent';
        feedbackText = 'Excelente! Você tem muito conhecimento sobre dengue!';
    } else if (percentage >= 60) {
        feedbackClass = 'good';
        feedbackText = 'Bom! Você conhece bastante sobre dengue.';
    } else if (percentage >= 40) {
        feedbackClass = 'good';
        feedbackText = 'Você pode melhorar seu conhecimento sobre dengue.';
    }
    
    return `
        <div class="results-container">
            <h1>Resultado Final</h1>
            <div class="score-display">${gameState.score}/${total}</div>
            <div class="percentage">${percentage}%</div>
            <div class="feedback ${feedbackClass}">${feedbackText}</div>
            <button class="btn" onclick="restartQuiz()">Jogar Novamente</button>
        </div>
    `;
}

// Funções de controle
function startQuiz() {
    gameState.currentPage = 'quiz';
    gameState.currentQuestion = 0;
    gameState.score = 0;
    gameState.selectedAnswer = null;
    gameState.answered = false;
    render();
}

function selectAnswer(index) {
    if (!gameState.answered) {
        gameState.selectedAnswer = index;
        render();
    }
}

function confirmAnswer() {
    gameState.answered = true;
    const question = questions[gameState.currentQuestion];
    if (gameState.selectedAnswer === question.correctAnswer) {
        gameState.score++;
    }
    render();
}

function nextQuestion() {
    gameState.currentQuestion++;
    gameState.selectedAnswer = null;
    gameState.answered = false;
    render();
}

function finishQuiz() {
    gameState.currentPage = 'results';
    render();
}

function restartQuiz() {
    gameState.currentPage = 'menu';
    gameState.currentQuestion = 0;
    gameState.score = 0;
    gameState.selectedAnswer = null;
    gameState.answered = false;
    render();
}

// Setup event listeners
function setupEventListeners() {
    // Event listeners são adicionados inline no HTML
}

// Iniciar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', init);

