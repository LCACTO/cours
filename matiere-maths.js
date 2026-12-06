// =====================================================
// ===== MATIÈRE : MATHS =====
// =====================================================
// Les cours et les quiz sont dans data.js (coursData / quizData) : ils ne sont pas modifiés.
// Ce fichier déclare uniquement l'onglet « Maths » et la liste de ses thèmes.

registerSubject({
    id: 'maths',
    label: 'Maths',
    // Icône de l'onglet : 4 opérations (+ − × ÷)
    iconSvg:
        '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/>' +
        '<path d="M8.5 6.6v3.8M6.6 8.5h3.8"/>' +
        '<path d="M13.6 8.5h3.8"/>' +
        '<path d="m6.9 13.9 3.2 3.2M10.1 13.9l-3.2 3.2"/>' +
        '<path d="M13.6 15.5h3.8"/>' +
        '<circle cx="15.5" cy="13.6" r=".7" fill="currentColor" stroke="none"/>' +
        '<circle cx="15.5" cy="17.4" r=".7" fill="currentColor" stroke="none"/>',
    mark: 'π',
    subtitle: 'Maîtrise les maths avec des cours et des quiz interactifs !',

    courses: coursData,
    quizzes: quizData,

    themes: [
        {
            id: 'thales', short: 'Thalès', icon: 'i-thales',
            desc: 'Découvre les rapports de longueurs dans les triangles',
            colors: { c1: '#2563EB', c2: '#0E7490', rgb: '37, 99, 235', textLight: '#1D4ED8', textDark: '#93BBFF' }
        },
        {
            id: 'pythagore', short: 'Pythagore', icon: 'i-pythagore',
            desc: 'Calcule les longueurs dans les triangles rectangles',
            colors: { c1: '#7C3AED', c2: '#C026D3', rgb: '124, 58, 237', textLight: '#6D28D9', textDark: '#C4B0FF' }
        },
        {
            id: 'calcul-litteral', short: 'Littéraux', icon: 'i-litteral',
            desc: 'Développe, réduis et factorise les expressions',
            colors: { c1: '#C2410C', c2: '#E11D48', rgb: '234, 88, 12', textLight: '#C2410C', textDark: '#FDBA74' }
        },
        {
            id: 'fractions', short: 'Fractions', icon: 'i-fractions',
            desc: 'Additionne, multiplie et divise les fractions',
            colors: { c1: '#047857', c2: '#0F766E', rgb: '5, 150, 105', textLight: '#047857', textDark: '#6EE7B7' }
        }
    ]
});
