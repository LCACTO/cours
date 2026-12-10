// ===== VARIABLES GLOBALES =====
let currentSubject = '';
let currentTheme = '';
let currentDifficulty = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;

// ===== FONCTIONS DE NAVIGATION =====
const TABBAR_SCREENS = ['home-screen', 'selection-screen', 'difficulty-screen', 'course-screen'];
const SUBJECT_KEY = 'mathquiz4eme_subject';

function showScreen(screenId) {
    // Masquer tous les écrans
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    
    // Afficher l'écran demandé (et revenir en haut de la page)
    const target = document.getElementById(screenId);
    target.classList.add('active');
    target.scrollTop = 0;

    // L'accueil est le niveau « matière » : on retire la couleur du thème précédent
    const app = document.querySelector('.app-container');
    if (screenId === 'home-screen') { app.removeAttribute('data-theme'); renderSubjectOverview(); }

    // Barre d'onglets visible sur les écrans de navigation (pas pendant un quiz ni les résultats)
    app.classList.toggle('with-tabbar', TABBAR_SCREENS.indexOf(screenId) !== -1 && SUBJECTS.length > 0);

    // Réaffiche le bouton clair/sombre
    const modeBtn = document.getElementById('mode-toggle');
    if (modeBtn) modeBtn.classList.remove('is-hidden');
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Matières : icônes, couleurs, onglets et accueil (voir subjects.js)
    initSubjects();

    // Historique : purge des résultats de plus d'1 an + compteur sur l'accueil
    purgeExpiredHistory();
    updateHistoryBadge();

    // Mode clair / sombre
    initColorMode();
});

// ===== MATIÈRES (ONGLETS) =====
function initSubjects() {
    injectSubjectAssets();

    // Grille de thèmes : un seul écouteur pour toutes les cartes (clic + clavier)
    const grid = document.getElementById('theme-grid');
    grid.addEventListener('click', function(e) {
        const card = e.target.closest('.theme-card');
        if (card) openTheme(card.dataset.theme);
    });
    grid.addEventListener('keydown', function(e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const card = e.target.closest('.theme-card');
        if (card) { e.preventDefault(); openTheme(card.dataset.theme); }
    });

    // Barre d'onglets
    document.getElementById('tabbar').addEventListener('click', function(e) {
        const tab = e.target.closest('.tab-item');
        if (tab) goToSubject(tab.dataset.subject);
    });

    // Dernière matière utilisée (sinon la première)
    let saved = null;
    try { saved = localStorage.getItem(SUBJECT_KEY); } catch (err) { /* stockage indisponible */ }
    const first = getSubject(saved) ? saved : (SUBJECTS[0] ? SUBJECTS[0].id : '');
    if (first) selectSubject(first);
    else renderHome();

    document.querySelector('.app-container').classList.toggle('with-tabbar', SUBJECTS.length > 0);
}

// Change de matière active (sans changer d'écran)
function selectSubject(id) {
    if (!getSubject(id)) return;
    currentSubject = id;
    document.querySelector('.app-container').dataset.subject = id;
    try { localStorage.setItem(SUBJECT_KEY, id); } catch (err) { /* ignore */ }
    renderTabs();
    renderHome();
}

// Appui sur un onglet : on revient à l'accueil de la matière
function goToSubject(id) {
    if (id !== currentSubject) selectSubject(id);
    showScreen('home-screen');
}

function renderTabs() {
    const bar = document.getElementById('tabbar');
    bar.hidden = SUBJECTS.length === 0;
    bar.innerHTML = SUBJECTS.map(s => `
        <button type="button" class="tab-item${s.id === currentSubject ? ' active' : ''}" data-subject="${esc(s.id)}"
                ${s.id === currentSubject ? 'aria-current="page"' : ''}>
            <span class="tab-icon">${iconMarkup(subjectIconId(s))}</span>
            <span class="tab-label">${esc(s.tabLabel)}</span>
        </button>`).join('');
}

    // Bandeau global : un quiz = un couple (thème, difficulté) disponible.
    // Les répétitions comptent une seule fois pour la progression, mais chaque
    // tentative enregistrée contribue à la moyenne de sa matière.
    function renderSubjectOverview() {
        const host = document.getElementById('subject-overview');
        if (!host) return;
        const history = getHistory();
        host.innerHTML = SUBJECTS.filter(s => !s.underConstruction).map(s => {
            const available = new Set();
            s.themes.forEach(t => {
                const levels = s.quizzes[t.id] || {};
                Object.keys(levels).forEach(level => {
                    if (Array.isArray(levels[level]) && levels[level].length > 0)
                        available.add(t.id + '/' + level);
                });
            });
            const attempts = history.filter(e => e.subject === s.id &&
                available.has(e.theme + '/' + e.difficulty) &&
                Number.isFinite(e.score) && Number.isFinite(e.total) && e.total > 0);
            const completed = new Set(attempts.map(e => e.theme + '/' + e.difficulty)).size;
            const total = available.size;
            const pct = total ? Math.round(completed / total * 100) : 0;
            const avg = attempts.length ? (attempts.reduce((sum, e) => sum + e.score / e.total * 20, 0) / attempts.length) : null;
            const note = avg === null ? '—' : avg.toLocaleString('fr-FR', {maximumFractionDigits: 1});
            const name = esc(s.tabLabel || s.label);
            const label = `${esc(s.label)} : ${completed} quiz sur ${total} réalisés (${pct} %)` +
                (avg === null ? ', pas encore de note' : `, note moyenne ${note} sur 20`);
            return `<div class="overview-tile" ${s.id === currentSubject ? 'data-current="true"' : ''} role="group" aria-label="${label}">
                <div class="overview-name">${name}</div>
                <div class="overview-values"><span class="overview-pct">${pct}%</span><span class="overview-avg">${avg === null ? '<b>—</b>' : `<b>${note}</b>/20`}</span></div>
                <div class="overview-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
            </div>`;
        }).join('') || '<p class="overview-empty">Aucun quiz disponible.</p>';
    }
// Accueil de la matière active : pastille, phrase d'accroche et cartes des thèmes
function renderHome() {
    renderSubjectOverview();
    const s = getSubject(currentSubject);
    const grid = document.getElementById('theme-grid');
    if (!s) {
        grid.innerHTML = '<p class="history-empty">Aucune matière disponible pour le moment.</p>';
        return;
    }
    document.getElementById('home-mark').textContent = s.mark;
    document.getElementById('home-subtitle').textContent = s.subtitle;

    // Matière en construction : « Under construction » à la place des thèmes
    const under = s.underConstruction;
    document.getElementById('construction').hidden = !under;
    document.getElementById('home-section-label').hidden = under;
    grid.hidden = under;
    if (under) {
        document.getElementById('construction-text').textContent =
            s.constructionText || 'Cette matière arrive bientôt. Reviens vite !';
        grid.innerHTML = '';
        return;
    }
    grid.innerHTML = s.themes.map(t => `
        <div class="theme-card" data-theme="${esc(t.id)}" role="button" tabindex="0">
            <div class="theme-icon">${iconMarkup(themeIconId(t))}</div>
            <h3>${esc(getThemeTitle(s.id, t.id))}</h3>
            <p>${esc(t.desc || '')}</p>
            <span class="theme-go" aria-hidden="true">${iconMarkup('i-chevron-right')}</span>
        </div>`).join('');
}

// Ouvre un thème de la matière active (Cours / Quiz)
function openTheme(themeId) {
    if (!getTheme(currentSubject, themeId)) return;
    currentTheme = themeId;
    document.querySelector('.app-container').dataset.theme = themeId;
    document.getElementById('selection-title').textContent = getThemeTitle(currentSubject, themeId);
    // Un thème peut n'avoir qu'un cours ou que des quiz (matières en construction)
    document.getElementById('btn-course').hidden = !hasCourse(currentSubject, themeId);
    document.getElementById('btn-quiz').hidden = !hasQuiz(currentSubject, themeId);
    showScreen('selection-screen');
}

// ===== GESTION DES COURS =====
function showCourse() {
    const courseContainer = document.getElementById('course-content');
    courseContainer.innerHTML = getSubject(currentSubject).courses[currentTheme].content;
    showScreen('course-screen');
}

// ===== GESTION DES QUIZ =====
function showDifficultySelection() {
    // On masque les niveaux qui n'ont pas (encore) de questions
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.hidden = !hasLevel(currentSubject, currentTheme, btn.dataset.level);
    });
    showScreen('difficulty-screen');
}

function startQuiz(difficulty) {
    currentDifficulty = difficulty;
    currentQuestions = getSubject(currentSubject).quizzes[currentTheme][difficulty];
    currentQuestionIndex = 0;
    userAnswers = [];
    score = 0;
    
    showScreen('quiz-screen');
    displayQuestion();
    updateProgress();
}

function displayQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    // Afficher la question
    document.getElementById('question-text').textContent = question.question;
    
    // Afficher les options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // Désactiver le bouton suivant
    document.getElementById('next-button').disabled = true;
}

function selectOption(index) {
    // Retirer la sélection précédente
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    
    // Sélectionner la nouvelle option
    options[index].classList.add('selected');
    
    // Sauvegarder la réponse
    userAnswers[currentQuestionIndex] = index;
    
    // Activer le bouton suivant
    document.getElementById('next-button').disabled = false;
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuestions.length) {
        displayQuestion();
        updateProgress();
    } else {
        // Quiz terminé
        calculateScore();
        showResults();
    }
}

function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('question-counter').textContent = 
        `Question ${currentQuestionIndex + 1}/${currentQuestions.length}`;
}

function calculateScore() {
    score = 0;
    currentQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });
}

function getResultMessage(percentage) {
    if (percentage === 100) {
        return { title: 'Parfait ! 🎉', message: 'Tu as tout juste ! Tu maîtrises parfaitement ce thème !' };
    } else if (percentage >= 80) {
        return { title: 'Excellent ! 🌟', message: 'Très bon travail ! Tu es sur la bonne voie !' };
    } else if (percentage >= 60) {
        return { title: 'Bien joué ! 👍', message: 'C\'est pas mal ! Continue de t\'entraîner !' };
    } else if (percentage >= 40) {
        return { title: 'Pas mal ! 💪', message: 'Tu progresses, continue tes efforts !' };
    }
    return { title: 'Continue ! 📚', message: 'N\'abandonne pas ! Relis le cours et réessaie !' };
}

// Affiche un résultat (quiz qui vient d'être terminé OU résultat relu depuis l'historique)
function renderResults(questions, answers, scoreValue) {
    const totalQuestions = questions.length;
    const percentage = Math.round((scoreValue / totalQuestions) * 100);
    const incorrect = totalQuestions - scoreValue;

    document.getElementById('score-percentage').textContent = percentage + '%';

    // Anneau de progression animé
    const ring = document.getElementById('score-circle');
    ring.style.setProperty('--pct', '0');
    requestAnimationFrame(() => requestAnimationFrame(() => ring.style.setProperty('--pct', String(percentage))));

    document.getElementById('score-value').textContent = `${scoreValue}/${totalQuestions}`;
    document.getElementById('correct-answers').textContent = scoreValue;
    document.getElementById('incorrect-answers').textContent = incorrect;

    const msg = getResultMessage(percentage);
    document.getElementById('results-title').textContent = msg.title;
    document.getElementById('results-message').textContent = msg.message;

    displayCorrections(questions, answers);
}

function showResults() {
    showScreen('results-screen');
    setResultsMode(null);
    renderResults(currentQuestions, userAnswers, score);

    // Sauvegarde automatique dans l'historique
    const saveNote = document.getElementById('save-note');
    const status = saveQuizResult();
    saveNote.hidden = false;
    saveNote.className = 'save-note ' + (status === 'ok' ? 'ok' : 'warn');
    if (status === 'ok') {
        saveNote.textContent = '✅ Résultat sauvegardé dans ton historique (conservé 1 an).';
    } else if (status === 'memory') {
        saveNote.textContent = '⚠️ Sauvegarde durable indisponible dans ce navigateur : ce résultat ne sera gardé que jusqu\'à la fermeture de la page.';
    }
    updateHistoryBadge();
}

function displayCorrections(questions, answers) {
    const correctionsContainer = document.getElementById('corrections-container');
    correctionsContainer.innerHTML = '<h3 class="corrections-title">📝 Corrections Détaillées</h3>';

    questions.forEach((question, index) => {
        const userAnswer = answers[index];
        const isCorrect = userAnswer === question.correct;

        const correctionDiv = document.createElement('div');
        correctionDiv.className = `correction-item ${isCorrect ? 'correct' : 'incorrect'}`;

        let html = `
            <div class="correction-question">
                Question ${index + 1} : ${esc(question.question)}
            </div>
            <div class="correction-status ${isCorrect ? 'correct' : 'incorrect'}">
                ${isCorrect ? '✓ Correct' : '✗ Incorrect'}
            </div>
        `;

        if (!isCorrect) {
            html += `
                <div class="correction-answer bad">
                    <strong>Ta réponse :</strong> ${esc(question.options[userAnswer]) || 'Aucune réponse'}
                </div>
            `;
        }

        html += `
            <div class="correction-answer good">
                <strong>Bonne réponse :</strong> ${esc(question.options[question.correct])}
            </div>
            <div class="correction-explanation">
                <strong>📖 Explication :</strong><br>
                ${esc(question.explanation)}
            </div>
        `;

        correctionDiv.innerHTML = html;
        correctionsContainer.appendChild(correctionDiv);
    });
}

function retryQuiz() {
    startQuiz(currentDifficulty);
}

function confirmQuit() {
    if (confirm('Es-tu sûr de vouloir quitter le quiz ? Ta progression sera perdue.')) {
        showScreen('selection-screen');
    }
}


// =====================================================
// ===== HISTORIQUE DES QUIZ (conservation 1 an) =====
// =====================================================
const HISTORY_KEY = 'mathquiz4eme_history_v1';
const DIFFICULTY_LABELS = { 'facile': 'Facile', 'moyen': 'Moyen', 'difficile': 'Difficile' };
const DIFFICULTY_LEVEL = { 'facile': 1, 'moyen': 2, 'difficile': 3 };

function themeIcon(subjectId, themeId) {
    const t = getTheme(subjectId, themeId);
    return iconMarkup(t ? themeIconId(t) : 'i-book');
}

// Nom de la matière d'un résultat (conservé dans le résultat, même si la matière disparaît)
function subjectLabelOf(entry) {
    const s = getSubject(entry.subject);
    return (s && s.label) || entry.subjectLabel || entry.subject || '';
}

function levelBars(difficulty) {
    const n = DIFFICULTY_LEVEL[difficulty] || 1;
    return '<span class="lvl lvl-' + n + '" aria-hidden="true"><i></i><i></i><i></i></span>';
}

let historyFilter = 'all';          // filtre de thème sélectionné
let historyScroll = 0;              // position de défilement de la liste
let currentHistoryId = null;        // résultat actuellement relu
let memoryHistory = [];             // secours si localStorage est indisponible
let storageAvailable = true;

function esc(value) {
    if (value === undefined || value === null) return '';
    return String(value)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// --- Dates : conservation = 1 an calendaire à partir de la date du quiz ---
function addYears(date, n) {
    const d = new Date(date.getTime());
    const month = d.getMonth();
    d.setFullYear(d.getFullYear() + n);
    if (d.getMonth() !== month) d.setDate(0);   // 29 février -> 28 février
    return d;
}

function expiryOf(entry) {
    return addYears(new Date(entry.timestamp), 1);
}

function isExpired(entry) {
    const t = new Date(entry.timestamp);
    return isNaN(t.getTime()) || expiryOf(entry).getTime() <= Date.now();
}

function formatLongDate(date) {
    const txt = date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    return txt.charAt(0).toUpperCase() + txt.slice(1);
}

function formatTime(date) {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

function dayKey(date) {
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${m}-${d}`;
}

// --- Lecture / écriture ---
function isValidEntry(e) {
    return e && typeof e.id === 'string' && typeof e.timestamp === 'string' &&
        Array.isArray(e.questions) && e.questions.length > 0 &&
        typeof e.score === 'number' && typeof e.theme === 'string';
}

// Les résultats enregistrés avant l'arrivée des onglets n'ont pas de matière : c'étaient des Maths
function withSubject(e) {
    if (!e.subject) e.subject = 'maths';
    return e;
}

function readHistory() {
    if (!storageAvailable) return memoryHistory.slice();
    try {
        const raw = localStorage.getItem(HISTORY_KEY);
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list.filter(isValidEntry).map(withSubject) : [];
    } catch (err) {
        storageAvailable = false;
        return memoryHistory.slice();
    }
}

// Retourne true si l'écriture durable a réussi
function writeHistory(list) {
    memoryHistory = list.slice();
    if (!storageAvailable) return false;
    // En cas de stockage plein, on supprime les plus anciens résultats un par un
    let toWrite = list.slice();
    while (true) {
        try {
            localStorage.setItem(HISTORY_KEY, JSON.stringify(toWrite));
            memoryHistory = toWrite.slice();
            return true;
        } catch (err) {
            if (toWrite.length <= 1) { storageAvailable = false; return false; }
            toWrite.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            toWrite.pop();
        }
    }
}

// Supprime les résultats de plus d'1 an
function purgeExpiredHistory() {
    const list = readHistory();
    const kept = list.filter(e => !isExpired(e));
    if (kept.length !== list.length) writeHistory(kept);
    return kept;
}

function getHistory() {
    return purgeExpiredHistory().sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

// --- Sauvegarde d'un quiz terminé ---
function saveQuizResult() {
    const now = new Date();
    const entry = {
        id: now.getTime().toString(36) + Math.random().toString(36).slice(2, 7),
        timestamp: now.toISOString(),
        subject: currentSubject,
        subjectLabel: (getSubject(currentSubject) && getSubject(currentSubject).label) || currentSubject,
        theme: currentTheme,
        themeTitle: getThemeTitle(currentSubject, currentTheme),
        difficulty: currentDifficulty,
        score: score,
        total: currentQuestions.length,
        // Copie complète des questions : la correction reste identique même si les quiz évoluent
        questions: currentQuestions.map((q, i) => ({
            question: q.question,
            options: q.options.slice(),
            correct: q.correct,
            explanation: q.explanation,
            answer: (typeof userAnswers[i] === 'number') ? userAnswers[i] : null
        }))
    };
    const list = purgeExpiredHistory();
    list.push(entry);
    return writeHistory(list) ? 'ok' : 'memory';
}

// --- Pastille compteur sur l'accueil ---
function updateHistoryBadge() {
    const count = getHistory().length;
    const badge = document.getElementById('history-entry-count');
    const sub = document.getElementById('history-entry-sub');
    if (badge) badge.textContent = count;
    if (sub) {
        sub.textContent = count === 0
            ? 'Aucun quiz sauvegardé pour l\'instant'
            : (count === 1 ? '1 quiz sauvegardé' : count + ' quiz sauvegardés');
    }
}

// --- Écran Historique ---
function scoreClass(percentage) {
    if (percentage >= 80) return 'good';
    if (percentage >= 50) return 'mid';
    return 'low';
}

function openHistory() {
    document.querySelector('.app-container').removeAttribute('data-theme');
    historyFilter = 'all';
    historyScroll = 0;
    renderHistory();
    showScreen('history-screen');
}

function backToHistory() {
    currentHistoryId = null;
    document.querySelector('.app-container').removeAttribute('data-theme');
    setResultsMode(null);
    renderHistory();
    showScreen('history-screen');
    document.getElementById('history-screen').scrollTop = historyScroll;
}

function setHistoryFilter(filter) {
    historyFilter = filter;
    renderHistory();
}

// Filtre de l'historique : 'all' | 's:<matière>' | 't:<matière>/<thème>'
function parseHistoryFilter(f) {
    if (f && f.indexOf('s:') === 0) return { subject: f.slice(2), theme: null };
    if (f && f.indexOf('t:') === 0) {
        const k = f.slice(2).split('/');
        return { subject: k[0], theme: k[1] };
    }
    return { subject: null, theme: null };
}

function renderHistory() {
    const all = getHistory();
    const flt = parseHistoryFilter(historyFilter);
    const filtered = all.filter(e =>
        (!flt.subject || e.subject === flt.subject) && (!flt.theme || e.theme === flt.theme));
    const live = liveSubjects();          // matières avec du contenu (hors « en construction »)
    const multi = live.length > 1;        // le nom de la matière n'est utile qu'à partir de 2 matières

    // Statistiques
    const stats = document.getElementById('history-stats');
    if (all.length === 0) {
        stats.innerHTML = '';
    } else {
        const subset = filtered.length ? filtered : all;
        const avg = Math.round(subset.reduce((sum, e) => sum + (e.score / e.total) * 100, 0) / subset.length);
        const best = Math.max.apply(null, subset.map(e => Math.round((e.score / e.total) * 100)));
        stats.innerHTML = `
            <div class="history-stat"><span>${subset.length}</span><small>Quiz</small></div>
            <div class="history-stat"><span>${avg}%</span><small>Moyenne</small></div>
            <div class="history-stat"><span>${best}%</span><small>Meilleur</small></div>
        `;
    }

    // Filtres : Tous · (matières si plusieurs onglets) · thèmes de la matière choisie
    const filters = document.getElementById('history-filters');
    const chips = [['all', 'Tous', historyFilter === 'all']];
    if (multi) {
        live.forEach(s => chips.push(['s:' + s.id, s.label, flt.subject === s.id]));
    }
    const themeSubject = getSubject(multi ? flt.subject : (live[0] && live[0].id));
    if (themeSubject) {
        themeSubject.themes.forEach(t => {
            const key = 't:' + themeSubject.id + '/' + t.id;
            chips.push([key, t.short || getThemeTitle(themeSubject.id, t.id), historyFilter === key]);
        });
    }
    filters.innerHTML = all.length === 0 ? '' : chips.map(c =>
        `<button type="button" class="history-chip ${c[2] ? 'active' : ''}" data-filter="${esc(c[0])}">${esc(c[1])}</button>`
    ).join('');
    filters.querySelectorAll('.history-chip').forEach(btn => {
        btn.addEventListener('click', () => setHistoryFilter(btn.dataset.filter));
    });

    // Liste groupée par date
    const list = document.getElementById('history-list');
    const clearBtn = document.getElementById('history-clear-btn');
    clearBtn.hidden = all.length === 0;

    if (all.length === 0) {
        list.innerHTML = `
            <div class="history-empty">
                <div class="history-empty-icon">🗂️</div>
                <h3>Pas encore de résultat</h3>
                <p>Termine un quiz : son résultat et sa correction seront automatiquement sauvegardés ici pendant 1 an.</p>
            </div>`;
        return;
    }
    if (filtered.length === 0) {
        list.innerHTML = `<div class="history-empty"><p>Aucun quiz sauvegardé pour ce thème.</p></div>`;
        return;
    }

    let html = '';
    let lastDay = '';
    filtered.forEach(e => {
        const d = new Date(e.timestamp);
        const key = dayKey(d);
        if (key !== lastDay) {
            html += `<h3 class="history-day">${esc(formatLongDate(d))}</h3>`;
            lastDay = key;
        }
        const pct = Math.round((e.score / e.total) * 100);
        html += `
            <button type="button" class="history-item" data-id="${esc(e.id)}">
                <span class="history-item-icon ${esc(e.theme)}">${themeIcon(e.subject, e.theme)}</span>
                <span class="history-item-main">
                    <strong>${esc(e.themeTitle)}</strong>
                    <small>${levelBars(e.difficulty)}${multi ? esc(subjectLabelOf(e)) + ' · ' : ''}${esc(DIFFICULTY_LABELS[e.difficulty] || e.difficulty)} · ${esc(formatTime(d))}</small>
                </span>
                <span class="history-score ${scoreClass(pct)}">${e.score}/${e.total}</span>
                <span class="history-chevron">›</span>
            </button>`;
    });
    list.innerHTML = html;
    list.querySelectorAll('.history-item').forEach(btn => {
        btn.addEventListener('click', () => openHistoryEntry(btn.dataset.id));
    });
}

// --- Relire un résultat + sa correction ---
function openHistoryEntry(id) {
    const entry = getHistory().find(e => e.id === id);
    if (!entry) { renderHistory(); return; }

    historyScroll = document.getElementById('history-screen').scrollTop;
    currentHistoryId = id;

    const container = document.querySelector('.app-container');
    if (entry.theme) container.dataset.theme = entry.theme;

    const questions = entry.questions.map(q => ({
        question: q.question, options: q.options, correct: q.correct, explanation: q.explanation
    }));
    const answers = entry.questions.map(q => q.answer);

    showScreen('results-screen');
    setResultsMode(entry);
    renderResults(questions, answers, entry.score);
}

// Bascule l'écran de résultats entre "quiz terminé" (entry = null) et "consultation historique"
function setResultsMode(entry) {
    const history = !!entry;
    document.getElementById('history-bar').hidden = !history;
    document.getElementById('results-buttons').hidden = history;
    document.getElementById('history-delete-btn').hidden = !history;
    if (history) document.getElementById('save-note').hidden = true;
    if (!history) {
        document.getElementById('save-note').hidden = true;
        return;
    }
    const d = new Date(entry.timestamp);
    document.getElementById('history-bar-date').textContent = `${formatLongDate(d)} à ${formatTime(d)}`;
    document.getElementById('history-bar-meta').textContent =
        `${liveSubjects().length > 1 ? subjectLabelOf(entry) + ' · ' : ''}${entry.themeTitle} · ${DIFFICULTY_LABELS[entry.difficulty] || entry.difficulty}`;
    document.getElementById('history-bar-expiry').textContent =
        `Conservé jusqu'au ${expiryOf(entry).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`;
}

// --- Suppression ---
function deleteCurrentHistoryEntry() {
    if (!currentHistoryId) return;
    if (!confirm('Supprimer définitivement ce résultat et sa correction ?')) return;
    writeHistory(readHistory().filter(e => e.id !== currentHistoryId));
    updateHistoryBadge();
    backToHistory();
}

function clearHistory() {
    if (!confirm('Effacer TOUT l\'historique ? Cette action est définitive.')) return;
    writeHistory([]);
    updateHistoryBadge();
    renderHistory();
}


// =====================================================
// ===== MODE CLAIR / SOMBRE =====
// =====================================================
const MODE_KEY = 'mathquiz4eme_mode';
const MODE_COLORS = { light: '#F3F4FA', dark: '#0A0C16' };

function currentMode() {
    return document.documentElement.getAttribute('data-mode') === 'dark' ? 'dark' : 'light';
}

function applyMode(mode) {
    document.documentElement.setAttribute('data-mode', mode);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', MODE_COLORS[mode]);

    const btn = document.getElementById('mode-toggle');
    if (btn) {
        const label = mode === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre';
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
        btn.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
    }
}

function toggleMode() {
    const next = currentMode() === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    root.classList.add('mode-anim');
    applyMode(next);
    try { localStorage.setItem(MODE_KEY, next); } catch (e) { /* stockage indisponible */ }
    setTimeout(() => root.classList.remove('mode-anim'), 350);
}

function initColorMode() {
    applyMode(currentMode());

    const btn = document.getElementById('mode-toggle');
    if (btn) btn.addEventListener('click', toggleMode);

    // Le bouton s'efface quand on fait défiler un écran (sauf pendant un quiz)
    document.addEventListener('scroll', function(e) {
        const t = e.target;
        if (!btn || !t || !t.classList || !t.classList.contains('screen') || t.id === 'quiz-screen') return;
        btn.classList.toggle('is-hidden', t.scrollTop > 40);
    }, true);

    // Sans choix explicite, on suit le réglage de l'appareil (même s'il change)
    if (window.matchMedia) {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const follow = e => {
            let saved = null;
            try { saved = localStorage.getItem(MODE_KEY); } catch (err) { /* ignore */ }
            if (saved !== 'light' && saved !== 'dark') applyMode(e.matches ? 'dark' : 'light');
        };
        if (mq.addEventListener) mq.addEventListener('change', follow);
        else if (mq.addListener) mq.addListener(follow);
    }
}
