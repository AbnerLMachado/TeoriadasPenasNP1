// Dados da aplicação
const appData = {
    "conceitos": {
        "definicao": "Pena é a sanção penal aplicada pelo Estado ao culpado pela prática de infração penal, consistente em privação ou restrição de bens jurídicos.",
        "vias": ["1ª via: Pena", "2ª via: Medida de segurança", "3ª via: Reparação do dano (Justiça restaurativa)"]
    },
    "finalidades": {
        "absolutista": "Retribuição – pena como castigo proporcional ao delito.",
        "relativista": {
            "geral_positiva": "Reafirmação da vigência da norma – efeito pedagógico.",
            "geral_negativa": "Intimidação coletiva (preventivo-geral).",
            "especial_positiva": "Ressocialização do condenado.",
            "especial_negativa": "Prevenir reincidência (inocuização)."
        },
        "mista": "Combina retribuição e prevenção (art.59 CP: 'necessária e suficiente à reprovação e prevenção do crime')."
    },
    "principios": [
        {"nome":"Legalidade/Anterioridade","descricao":"Pena só prevista em lei anterior ao fato (art.5º XXXIX CF)."},
        {"nome":"Personalidade/Intransmissibilidade","descricao":"Nenhuma pena passa da pessoa do condenado (art.5º XLV)."},
        {"nome":"Individualização","descricao":"Cômputo legislativo, judicial e executório da pena (art.5º XLVI)."},
        {"nome":"Proporcionalidade","descricao":"Adequação entre gravidade do delito e sanção."},
        {"nome":"Humanização","descricao":"Vedação de penas cruéis, de morte (salvo guerra), perpétuas, trabalhos forçados, banimento (art.5º XLVII)."},
        {"nome":"Ne bis in idem","descricao":"Proibição de dupla punição pelo mesmo fato."}
    ],
    "especies": [
        {"tipo":"Privativa de liberdade","subtipos":["Reclusão","Detenção","Prisão simples"]},
        {"tipo":"Restritiva de direitos","subtipos":["Prestação de serviços à comunidade","Limitação de fim de semana","Interdição de direitos","Prestação pecuniária"]},
        {"tipo":"Multa","subtipos":[]}
    ],
    "penas_proibidas":["Morte (salvo guerra)","Perpétua","Trabalhos forçados","Banimento","Cruéis"],
    "dosimetria": {
        "fases": [
            {"nome":"1ª Fase – Pena-base","elementos":"Oito circunstâncias judiciais (art.59)"},
            {"nome":"2ª Fase – Atenuantes/Agravantes","elementos":"arts. 61-66, respeito às margens"},
            {"nome":"3ª Fase – Causas de aumento/diminuição","elementos":"Cálculo por frações (1/6 etc.)"}
        ],
        "metodo":"Trifásico de Nelson Hungria"
    },
    "fases_aplicacao": [
        "Fixação da pena-base",
        "Pena intermediária", 
        "Pena definitiva",
        "Análise de regime inicial, substituição (penas alternativas) e sursis"
    ],
    "quiz": [
        {
            "pergunta":"Assinale a alternativa INCORRETA quanto às penas constitucionais.",
            "opcoes":["Lei regula individualização e admite várias espécies","Pena cumprida em estabelecimentos distintos por idade e sexo","Princípio da humanidade protege dignidade","Há proibição de morte mesmo em guerra"],
            "resposta":3,
            "explicacao":"A Constituição permite pena de morte em caso de guerra declarada (art. 5º, XLVII, 'a')."
        },
        {
            "pergunta":"Método trifásico aplica causas de aumento em qual fase?",
            "opcoes":["Primeira","Segunda","Terceira","Não se aplica"],
            "resposta":2,
            "explicacao":"As causas de aumento e diminuição são aplicadas na terceira fase do método trifásico."
        },
        {
            "pergunta":"Princípio que impede pena a familiares:",
            "opcoes":["Legalidade","Personalidade","Proporcionalidade","Humanidade"],
            "resposta":1,
            "explicacao":"O princípio da personalidade/intransmissibilidade impede que a pena passe da pessoa do condenado."
        },
        {
            "pergunta":"Teoria mista combina:",
            "opcoes":["Retribuição e prevenção","Incapacitação e vingança","Ressocialização e intimidação geral","Somente retribuição"],
            "resposta":0,
            "explicacao":"A teoria mista (eclética) combina retribuição e prevenção, sendo adotada pelo art. 59 do CP."
        },
        {
            "pergunta":"Qual das penas é proibida pela CF?",
            "opcoes":["Multa","Prestação de serviços","Trabalhos forçados","Detenção"],
            "resposta":2,
            "explicacao":"Trabalhos forçados são expressamente proibidos pelo art. 5º, XLVII, 'c' da CF."
        },
        {
            "pergunta":"Circunstâncias judiciais são aplicadas em:",
            "opcoes":["1ª fase","2ª fase","3ª fase","Executório"],
            "resposta":0,
            "explicacao":"As oito circunstâncias judiciais do art. 59 são aplicadas na primeira fase (pena-base) do método trifásico."
        }
    ]
};

// Estado da aplicação
let appState = {
    currentSection: 'conceitos',
    completedSections: new Set(),
    currentQuizQuestion: 0,
    quizScore: 0,
    quizAnswered: false,
    sidebarOpen: false
};

// Seções disponíveis
const sections = [
    'conceitos', 'finalidades', 'principios', 'especies', 
    'penas-proibidas', 'dosimetria', 'fases-aplicacao', 'quiz', 'resumo'
];

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadProgress();
    updateProgress();
    setupCompletionStatus();
    initializeQuiz();
});

function initializeApp() {
    // Aplicar tema inicial
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-color-scheme', currentTheme);
    updateThemeIcon(currentTheme);
    
    // Mostrar seção inicial
    showSection(appState.currentSection);
    updateNavigation();
    updateProgress();
}

function setupEventListeners() {
    // Navegação do menu
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            showSection(section);
        });
    });

    // Toggle do sidebar (mobile)
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            appState.sidebarOpen = !appState.sidebarOpen;
            sidebar.classList.toggle('active', appState.sidebarOpen);
        });
    }

    // Fechar sidebar ao clicar fora (mobile)
    document.addEventListener('click', (e) => {
        const sidebar = document.getElementById('sidebar');
        const sidebarToggle = document.getElementById('sidebar-toggle');
        
        if (window.innerWidth <= 1024 && appState.sidebarOpen && sidebar && sidebarToggle) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                appState.sidebarOpen = false;
                sidebar.classList.remove('active');
            }
        }
    });

    // Toggle de tema
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Botões de navegação anterior/próximo
    const prevBtn = document.getElementById('prev-section');
    const nextBtn = document.getElementById('next-section');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', goToPreviousSection);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', goToNextSection);
    }

    // Botão voltar ao topo
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', scrollToTop);
    }

    // Mostrar/ocultar botão voltar ao topo
    window.addEventListener('scroll', () => {
        const backToTop = document.getElementById('back-to-top');
        if (backToTop) {
            const shouldShow = window.scrollY > 200;
            backToTop.classList.toggle('hidden', !shouldShow);
        }
    });

    // Botões de marcar como concluído
    document.querySelectorAll('.complete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const section = btn.dataset.section;
            toggleSectionCompletion(section);
        });
    });

    // Quiz
    setupQuizListeners();

    // Atalhos de teclado
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

function showSection(sectionId) {
    // Esconder todas as seções
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar seção selecionada
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        appState.currentSection = sectionId;
    }

    // Atualizar navegação
    updateNavigation();
    
    // Scroll para o topo
    scrollToTop();
    
    // Fechar sidebar em mobile
    if (window.innerWidth <= 1024) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            sidebar.classList.remove('active');
            appState.sidebarOpen = false;
        }
    }

    // Salvar progresso
    saveProgress();
}

function updateNavigation() {
    // Atualizar links ativos
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === appState.currentSection) {
            link.classList.add('active');
        }
    });

    // Atualizar botões anterior/próximo
    const currentIndex = sections.indexOf(appState.currentSection);
    const prevBtn = document.getElementById('prev-section');
    const nextBtn = document.getElementById('next-section');

    if (prevBtn) {
        prevBtn.disabled = currentIndex <= 0;
        prevBtn.style.opacity = currentIndex <= 0 ? '0.5' : '1';
    }

    if (nextBtn) {
        nextBtn.disabled = currentIndex >= sections.length - 1;
        nextBtn.style.opacity = currentIndex >= sections.length - 1 ? '0.5' : '1';
    }
}

function updateProgress() {
    const totalSections = sections.length;
    const completedCount = appState.completedSections.size;
    const progressPercentage = (completedCount / totalSections) * 100;

    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');

    if (progressFill) {
        progressFill.style.width = `${progressPercentage}%`;
    }

    if (progressText) {
        progressText.textContent = `${Math.round(progressPercentage)}% concluído`;
    }

    // Atualizar botões de conclusão
    document.querySelectorAll('.complete-btn').forEach(btn => {
        const section = btn.dataset.section;
        const isCompleted = appState.completedSections.has(section);
        
        btn.classList.toggle('completed', isCompleted);
        btn.innerHTML = isCompleted 
            ? '<i class="fas fa-check"></i> Concluído'
            : '<i class="fas fa-check"></i> Marcar como Concluído';
    });
}

function toggleSectionCompletion(section) {
    if (appState.completedSections.has(section)) {
        appState.completedSections.delete(section);
    } else {
        appState.completedSections.add(section);
    }
    
    updateProgress();
    updateCompletionStatus();
    saveProgress();
}

function setupCompletionStatus() {
    const completionContainer = document.getElementById('completion-status');
    if (!completionContainer) return;

    const sectionNames = {
        'conceitos': 'Conceitos',
        'finalidades': 'Finalidades',
        'principios': 'Princípios',
        'especies': 'Espécies de Penas',
        'penas-proibidas': 'Penas Proibidas',
        'dosimetria': 'Dosimetria',
        'fases-aplicacao': 'Fases de Aplicação',
        'quiz': 'Quiz',
        'resumo': 'Resumo'
    };

    completionContainer.innerHTML = sections.map(section => {
        const isCompleted = appState.completedSections.has(section);
        return `
            <div class="completion-item ${isCompleted ? 'completed' : ''}">
                <i class="fas ${isCompleted ? 'fa-check-circle' : 'fa-circle'}"></i>
                <span>${sectionNames[section]}</span>
            </div>
        `;
    }).join('');
}

function updateCompletionStatus() {
    setupCompletionStatus();
}

function goToPreviousSection() {
    const currentIndex = sections.indexOf(appState.currentSection);
    if (currentIndex > 0) {
        showSection(sections[currentIndex - 1]);
    }
}

function goToNextSection() {
    const currentIndex = sections.indexOf(appState.currentSection);
    if (currentIndex < sections.length - 1) {
        showSection(sections[currentIndex + 1]);
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-color-scheme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-color-scheme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('#theme-toggle i');
    if (themeIcon) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Quiz
function initializeQuiz() {
    appState.currentQuizQuestion = 0;
    appState.quizScore = 0;
    appState.quizAnswered = false;
    
    if (appData.quiz && appData.quiz.length > 0) {
        displayQuestion();
    }
}

function setupQuizListeners() {
    const nextBtn = document.getElementById('quiz-next');
    const startOverBtn = document.getElementById('quiz-start-over');

    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
    }
    
    if (startOverBtn) {
        startOverBtn.addEventListener('click', restartQuiz);
    }
}

function displayQuestion() {
    const question = appData.quiz[appState.currentQuizQuestion];
    if (!question) return;

    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('quiz-options');
    const counter = document.getElementById('quiz-counter');
    const progressBar = document.getElementById('quiz-progress');
    const feedback = document.getElementById('quiz-feedback');
    const nextBtn = document.getElementById('quiz-next');

    // Atualizar pergunta
    if (questionText) {
        questionText.textContent = question.pergunta;
    }

    // Atualizar contador
    if (counter) {
        counter.textContent = `Questão ${appState.currentQuizQuestion + 1} de ${appData.quiz.length}`;
    }

    // Atualizar barra de progresso
    if (progressBar) {
        const progress = ((appState.currentQuizQuestion) / appData.quiz.length) * 100;
        progressBar.style.width = `${progress}%`;
    }

    // Criar opções
    if (optionsContainer) {
        optionsContainer.innerHTML = question.opcoes.map((opcao, index) => `
            <button class="quiz-option" onclick="selectAnswer(${index})" data-index="${index}">
                ${opcao}
            </button>
        `).join('');
    }

    // Resetar feedback e botões
    if (feedback) {
        feedback.classList.remove('show', 'correct', 'incorrect');
        feedback.innerHTML = '';
    }

    if (nextBtn) {
        nextBtn.classList.add('hidden');
    }

    appState.quizAnswered = false;
}

// Tornar função global para onclick
window.selectAnswer = function(selectedIndex) {
    if (appState.quizAnswered) return;

    const question = appData.quiz[appState.currentQuizQuestion];
    const options = document.querySelectorAll('.quiz-option');
    const feedback = document.getElementById('quiz-feedback');
    const nextBtn = document.getElementById('quiz-next');
    const correctIndex = question.resposta;

    appState.quizAnswered = true;

    // Marcar opções
    options.forEach((option, index) => {
        option.disabled = true;
        if (index === correctIndex) {
            option.classList.add('correct');
        } else if (index === selectedIndex && index !== correctIndex) {
            option.classList.add('incorrect');
        }
        if (index === selectedIndex) {
            option.classList.add('selected');
        }
    });

    // Mostrar feedback
    const isCorrect = selectedIndex === correctIndex;
    if (isCorrect) {
        appState.quizScore++;
    }

    if (feedback) {
        feedback.innerHTML = `
            <strong>${isCorrect ? 'Correto!' : 'Incorreto!'}</strong><br>
            ${question.explicacao}
        `;
        feedback.classList.add('show', isCorrect ? 'correct' : 'incorrect');
    }

    // Mostrar botão próximo ou resultado
    if (appState.currentQuizQuestion < appData.quiz.length - 1) {
        if (nextBtn) {
            nextBtn.classList.remove('hidden');
        }
    } else {
        setTimeout(showQuizResult, 1500);
    }
};

function nextQuestion() {
    appState.currentQuizQuestion++;
    if (appState.currentQuizQuestion < appData.quiz.length) {
        displayQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    const questionContainer = document.querySelector('.quiz-question');
    const resultContainer = document.getElementById('quiz-result');
    const scoreElement = document.getElementById('quiz-score');
    const progressBar = document.getElementById('quiz-progress');

    // Esconder pergunta
    if (questionContainer) {
        questionContainer.style.display = 'none';
    }

    // Mostrar resultado
    if (resultContainer) {
        resultContainer.classList.remove('hidden');
    }

    // Atualizar pontuação
    const percentage = Math.round((appState.quizScore / appData.quiz.length) * 100);
    let performanceText = '';
    let performanceClass = '';

    if (percentage >= 80) {
        performanceText = 'Excelente! 🎉';
        performanceClass = 'success';
    } else if (percentage >= 60) {
        performanceText = 'Bom trabalho! 👍';
        performanceClass = 'warning';
    } else {
        performanceText = 'Continue estudando! 📚';
        performanceClass = 'error';
    }

    if (scoreElement) {
        scoreElement.innerHTML = `
            <div class="status status--${performanceClass}">
                ${performanceText}
            </div>
            <div style="margin-top: 16px;">
                <strong>${appState.quizScore} de ${appData.quiz.length} corretas</strong><br>
                <span style="font-size: 18px;">${percentage}%</span>
            </div>
        `;
    }

    // Completar barra de progresso
    if (progressBar) {
        progressBar.style.width = '100%';
    }

    // Marcar quiz como concluído se pontuação for boa
    if (percentage >= 60) {
        appState.completedSections.add('quiz');
        updateProgress();
        updateCompletionStatus();
        saveProgress();
    }
}

function restartQuiz() {
    const questionContainer = document.querySelector('.quiz-question');
    const resultContainer = document.getElementById('quiz-result');

    // Mostrar pergunta, esconder resultado
    if (questionContainer) {
        questionContainer.style.display = 'block';
    }
    if (resultContainer) {
        resultContainer.classList.add('hidden');
    }

    // Resetar estado
    initializeQuiz();
}

// Atalhos de teclado
function handleKeyboardShortcuts(e) {
    // Setas para navegação
    if (e.altKey) {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goToPreviousSection();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            goToNextSection();
        }
    }
}

// LocalStorage functions
function saveProgress() {
    const progressData = {
        currentSection: appState.currentSection,
        completedSections: Array.from(appState.completedSections),
        quizScore: appState.quizScore
    };
    
    localStorage.setItem('penaProgress', JSON.stringify(progressData));
}

function loadProgress() {
    const savedProgress = localStorage.getItem('penaProgress');
    
    if (savedProgress) {
        try {
            const progressData = JSON.parse(savedProgress);
            appState.currentSection = progressData.currentSection || 'conceitos';
            appState.completedSections = new Set(progressData.completedSections || []);
            appState.quizScore = progressData.quizScore || 0;
        } catch (error) {
            console.log('Erro ao carregar progresso:', error);
        }
    }
}

// Gerenciamento de eventos de redimensionamento
window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            sidebar.classList.remove('active');
            appState.sidebarOpen = false;
        }
    }
});

// Log de inicialização
console.log('⚖️ Aplicação Teoria Geral da Pena carregada com sucesso!');