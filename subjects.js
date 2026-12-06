// =====================================================
// ===== REGISTRE DES MATIÈRES (onglets de l'application) =====
// =====================================================
// Chaque matière = un onglet en bas de l'écran (Maths, Français, …).
// Pour AJOUTER une matière, on ne touche ni à script.js, ni à styles.css, ni à index.html
// (sauf pour ajouter une ligne <script>) : on crée un fichier qui appelle registerSubject({...}).
// Voir AJOUTER_UNE_MATIERE.md et le modèle _modele-matiere.js.

const SUBJECTS = [];

const SUBJECT_ID_RE = /^[a-z0-9-]+$/;

function getSubject(id) {
    return SUBJECTS.find(s => s.id === id) || null;
}

// Matières « réelles » (hors matières en construction) : sert à l'historique
function liveSubjects() {
    return SUBJECTS.filter(s => !s.underConstruction);
}

function getTheme(subjectId, themeId) {
    const s = getSubject(subjectId);
    return s ? (s.themes.find(t => t.id === themeId) || null) : null;
}

// Titre d'un thème : celui du cours s'il existe, sinon celui déclaré dans la matière
function getThemeTitle(subjectId, themeId) {
    const s = getSubject(subjectId);
    const t = getTheme(subjectId, themeId);
    if (s && s.courses && s.courses[themeId] && s.courses[themeId].title) return s.courses[themeId].title;
    return (t && (t.title || t.short)) || themeId;
}

function hasCourse(subjectId, themeId) {
    const s = getSubject(subjectId);
    return !!(s && s.courses && s.courses[themeId] && s.courses[themeId].content);
}

function hasQuiz(subjectId, themeId) {
    const s = getSubject(subjectId);
    return !!(s && s.quizzes && s.quizzes[themeId] &&
        Object.keys(s.quizzes[themeId]).some(d => Array.isArray(s.quizzes[themeId][d]) && s.quizzes[themeId][d].length));
}

function hasLevel(subjectId, themeId, level) {
    const s = getSubject(subjectId);
    const q = s && s.quizzes && s.quizzes[themeId] && s.quizzes[themeId][level];
    return Array.isArray(q) && q.length > 0;
}

// Déclare une matière. Format attendu :
// {
//   id: 'maths',                          // minuscules / chiffres / tirets, unique
//   label: 'Maths',                       // nom affiché dans l'onglet
//   iconSvg: '<path d="..."/>',           // icône de l'onglet (tracé SVG 24×24)  — ou  icon: 'i-xxx'
//   tabLabel: 'Maths',                    // (facultatif) libellé court sous l'icône de l'onglet (sinon label)
//   mark: 'π',                            // pastille en haut de l'accueil de la matière
//   subtitle: 'Phrase sous le titre',
//   accent: { c1, c2, rgb, textLight, textDark },   // (facultatif) couleur de la matière
//   courses: { idTheme: { title, content } },
//   quizzes: { idTheme: { facile: [...], moyen: [...], difficile: [...] } },
//   underConstruction: true,              // (facultatif) l'accueil de la matière affiche « Under construction »
//   constructionText: '...',              // (facultatif) phrase sous « Under construction »
//   themes: [ { id, short, desc, icon | iconSvg, colors: { c1, c2, rgb, textLight, textDark } } ]
//            (title : facultatif — nom complet du thème s'il n'a pas de cours ; sinon le titre du cours est utilisé)
// }
function registerSubject(def) {
    if (!def || !SUBJECT_ID_RE.test(def.id || '')) {
        console.warn('registerSubject : identifiant invalide', def && def.id);
        return;
    }
    if (getSubject(def.id)) {
        console.warn('registerSubject : la matière « ' + def.id + ' » est déjà déclarée');
        return;
    }
    const themes = (def.themes || []).filter(t => {
        if (!t || !SUBJECT_ID_RE.test(t.id || '')) { console.warn('Thème ignoré (identifiant invalide)', t && t.id); return false; }
        if (SUBJECTS.some(s => s.themes.some(x => x.id === t.id))) {
            console.warn('Thème ignoré : l\'identifiant « ' + t.id + ' » existe déjà dans une autre matière (les identifiants de thèmes doivent être uniques)');
            return false;
        }
        return true;
    });
    SUBJECTS.push({
        id: def.id,
        label: def.label || def.id,
        tabLabel: def.tabLabel || def.label || def.id,
        underConstruction: !!def.underConstruction,
        constructionText: def.constructionText || '',
        icon: def.icon || null,
        iconSvg: def.iconSvg || null,
        mark: def.mark || (def.label || def.id).charAt(0).toUpperCase(),
        subtitle: def.subtitle || '',
        accent: def.accent || null,
        courses: def.courses || {},
        quizzes: def.quizzes || {},
        themes: themes
    });
}

// ----- Identifiant d'icône (sprite SVG) d'une matière ou d'un thème -----
function subjectIconId(s) { return s.icon || (s.iconSvg ? 'i-subject-' + s.id : 'i-book'); }
function themeIconId(t)   { return t.icon || (t.iconSvg ? 'i-theme-' + t.id : 'i-book'); }

function iconMarkup(id) {
    return '<svg class="ico" aria-hidden="true"><use href="#' + id + '"/></svg>';
}

// ----- Injecte icônes et couleurs déclarées par les matières -----
function injectSubjectAssets() {
    // 1) Icônes fournies sous forme de tracés SVG
    const sprite = document.getElementById('icon-sprite');
    if (sprite) {
        let symbols = '';
        SUBJECTS.forEach(s => {
            if (!s.icon && s.iconSvg) symbols += '<symbol id="' + subjectIconId(s) + '" viewBox="0 0 24 24">' + s.iconSvg + '</symbol>';
            s.themes.forEach(t => {
                if (!t.icon && t.iconSvg) symbols += '<symbol id="' + themeIconId(t) + '" viewBox="0 0 24 24">' + t.iconSvg + '</symbol>';
            });
        });
        if (symbols) sprite.insertAdjacentHTML('beforeend', symbols);
    }

    // 2) Couleurs (matière puis thème : le thème l'emporte quand il est ouvert)
    let subjectCss = '';
    let themeCss = '';
    SUBJECTS.forEach(s => {
        if (s.accent) {
            subjectCss += '.app-container[data-subject="' + s.id + '"]{' + accentVars(s.accent) + '}\n';
        }
        s.themes.forEach(t => {
            const c = t.colors;
            if (!c) return;
            themeCss += '.app-container[data-theme="' + t.id + '"]{' + accentVars(c) + '}\n';
            themeCss += '.theme-card[data-theme="' + t.id + '"],.history-item-icon.' + t.id +
                '{--c1:' + c.c1 + ';--c2:' + c.c2 + ';--c-rgb:' + c.rgb + ';}\n';
        });
    });
    const css = subjectCss + themeCss;
    if (css) {
        const style = document.createElement('style');
        style.id = 'subjects-style';
        style.textContent = css;
        document.head.appendChild(style);
    }
}

function accentVars(c) {
    return '--accent:' + c.c1 + ';--accent-2:' + c.c2 + ';--accent-rgb:' + c.rgb + ';' +
        '--t-text-l:' + (c.textLight || c.c1) + ';--t-text-d:' + (c.textDark || c.c2) + ';';
}
