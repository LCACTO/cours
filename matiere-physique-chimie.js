// =====================================================
// ===== MATIÈRE : PHYSIQUE-CHIMIE =====
// =====================================================
// Matière EN CONSTRUCTION : l'onglet existe déjà, son accueil affiche « Under construction ».
//
// Pour la remplir plus tard :
//   1. supprime la ligne  underConstruction: true
//   2. ajoute des thèmes dans  themes: [...]  et leurs cours / quiz
//      (même principe que matiere-maths.js ; voir _modele-matiere.js)
// Rien d'autre à modifier dans l'application.

registerSubject({
    id: 'physique-chimie',
    label: 'Physique-Chimie',     // nom complet (historique, accessibilité)
    tabLabel: 'Phys-Chimie',      // libellé court sous l'icône de la barre d'onglets
    mark: 'Φ',                    // pastille en haut de l'accueil de la matière
    subtitle: 'Révise la physique-chimie avec des cours et des quiz interactifs !',

    underConstruction: true,
    constructionText: 'Les cours de Physique-Chimie arrivent bientôt. Reviens vite !',

    // Icône de l'onglet : un erlenmeyer
    iconSvg:
        '<path d="M9.5 3.5h5"/>' +
        '<path d="M10.5 3.5v6L5.1 18.6A1.6 1.6 0 0 0 6.5 21h11a1.6 1.6 0 0 0 1.4-2.4L13.5 9.5v-6"/>' +
        '<path d="M7.7 15h8.6"/>',

    // Couleur de la matière : bleu-cyan
    accent: { c1: '#0E7490', c2: '#0369A1', rgb: '14, 116, 144', textLight: '#0B6580', textDark: '#67E8F9' },

    courses: {},
    quizzes: {},
    themes: []
});
