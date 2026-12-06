// =====================================================================
//  MODÈLE POUR AJOUTER UNE MATIÈRE (un nouvel onglet)
// =====================================================================
//  1. Copie ce fichier et renomme la copie, par exemple :  matiere-francais.js
//  2. Remplace les valeurs ci-dessous (identifiants, textes, cours, questions, couleurs).
//  3. Dans index.html, ajoute UNE ligne juste après matiere-maths.js :
//         <script src="matiere-francais.js"></script>
//  4. Mets le fichier en ligne avec les autres. L'onglet apparaît tout seul.
//
//  Ce fichier est un MODÈLE : tant qu'il n'est pas référencé dans index.html, il n'a aucun effet.
//
//  Règles à respecter
//   - Les identifiants (id) : minuscules, chiffres et tirets uniquement (ex. 'conjugaison').
//   - L'id d'une matière et ceux de ses thèmes doivent être UNIQUES dans toute l'application
//     (pas deux thèmes 'fractions', même dans deux matières différentes).
//   - Un thème peut n'avoir qu'un cours, ou que des quiz : le bouton manquant est masqué.
//   - Chaque question : 4 options, "correct" = position de la bonne réponse (0, 1, 2 ou 3).
// =====================================================================

(function () {   // la fonction isole les noms de variables : aucun conflit avec les autres matières

    // ----- COURS : un cours par thème (du HTML, avec les mêmes classes que les cours de maths) -----
    const cours = {
        'mon-theme': {
            title: 'Titre du thème',
            content: `
                <h2>📖 Titre du thème</h2>

                <h3>🎯 Premier paragraphe</h3>
                <p>Explique la notion ici.</p>

                <div class="formula-box">
                    Règle à retenir
                </div>

                <div class="example-box">
                    <h4>💡 Exemple</h4>
                    <p>Un exemple détaillé.</p>
                </div>

                <h3>⚠️ Points d'attention</h3>
                <p>• Un piège à éviter.</p>
            `
        }
    };

    // ----- QUIZ : par thème, trois niveaux (facile / moyen / difficile) de 5 questions conseillées -----
    const quiz = {
        'mon-theme': {
            'facile': [
                {
                    "question": "Texte de la question ?",
                    "options": ["Réponse A", "Réponse B", "Réponse C", "Réponse D"],
                    "correct": 1,
                    "explanation": "Explique pourquoi la réponse B est la bonne."
                }
                // ... ajoute d'autres questions séparées par des virgules
            ],
            'moyen': [],        // laisse vide : le niveau est masqué tant qu'il n'a pas de questions
            'difficile': []
        }
    };

    // ----- DÉCLARATION DE LA MATIÈRE -----
    registerSubject({
        id: 'exemple',                       // identifiant unique de la matière
        label: 'Exemple',                    // nom complet de la matière
        // tabLabel: 'Ex.',                  // (facultatif) libellé COURT sous l'icône de l'onglet : utile pour un nom long
        //                                   //   (sinon c'est « label » ; prévoir ≤ 11 caractères quand il y a 4-5 onglets)
        // underConstruction: true,          // (facultatif) matière pas prête : l'accueil affiche « Under construction »
        //                                   //   à la place des thèmes (cours/quiz/thèmes peuvent rester vides).
        //                                   //   Pour la publier : supprime cette ligne et ajoute les thèmes.
        // constructionText: 'Bientôt !',    // (facultatif) phrase sous « Under construction »
        mark: 'Ex',                          // pastille en haut de l'accueil de la matière (1 à 2 caractères)
        subtitle: 'Phrase d\'accroche affichée sous le titre de l\'accueil.',

        // Icône de l'onglet : tracé SVG dans une grille 24 × 24 (trait de 2, sans remplissage).
        // Exemple ci-dessous : un livre ouvert.
        iconSvg:
            '<path d="M12 6.8C10.4 5.2 8 4.6 4 4.6v12.8c4 0 6.4.6 8 2.2 1.6-1.6 4-2.2 8-2.2V4.6c-4 0-6.4.6-8 2.2z"/>' +
            '<path d="M12 6.8v12.8"/>',

        // Couleur de la matière sur son accueil (facultatif : sans cela, violet-indigo par défaut)
        accent: { c1: '#0F766E', c2: '#0369A1', rgb: '15, 118, 110', textLight: '#0F766E', textDark: '#5EEAD4' },

        courses: cours,
        quizzes: quiz,

        themes: [
            {
                id: 'mon-theme',              // doit correspondre à la clé utilisée dans cours et quiz
                short: 'Mon thème',           // libellé court (filtres de l'historique)
                // title: 'Titre complet',    // (facultatif) seulement si le thème n'a pas de cours : sinon c'est le titre du cours
                desc: 'Phrase affichée sous le titre de la carte.',
                iconSvg: '<circle cx="12" cy="12" r="8"/><path d="M8.5 12.5l2.4 2.4 4.6-5"/>',   // ou icon: 'i-book'
                // Couleurs du thème : c1/c2 = dégradé, rgb = c1 en "R, G, B",
                // textLight / textDark = couleur des titres en mode clair / sombre (lisible sur fond blanc / sombre)
                colors: { c1: '#0F766E', c2: '#0369A1', rgb: '15, 118, 110', textLight: '#0F766E', textDark: '#5EEAD4' }
            }
        ]
    });

})();
