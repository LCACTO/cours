// ===== DONNÉES DES COURS =====
const coursData = {
    'thales': {
        title: 'Théorème de Thalès',
        content: `
            <h2>📏 Théorème de Thalès</h2>
            
            <h3>🎯 Qu'est-ce que le théorème de Thalès ?</h3>
            <p>
                Le théorème de Thalès est un outil fondamental en géométrie qui permet de calculer des longueurs 
                dans des configurations de triangles avec des droites parallèles.
            </p>
            
            <h3>📐 Énoncé du théorème</h3>
            <p>
                Si dans un triangle ABC, une droite (MN) est parallèle à un côté (BC) et coupe les deux autres côtés 
                en M et N, alors on a l'égalité des rapports suivants :
            </p>
            
            <div class="formula-box">
                AM/AB = AN/AC = MN/BC
            </div>
            
            <h3>📝 Comment l'utiliser ?</h3>
            <p><strong>Étape 1 :</strong> Vérifie que tu as bien une configuration de Thalès (deux droites parallèles coupant deux autres droites).</p>
            <p><strong>Étape 2 :</strong> Identifie les longueurs connues et celle que tu cherches.</p>
            <p><strong>Étape 3 :</strong> Écris l'égalité des rapports.</p>
            <p><strong>Étape 4 :</strong> Utilise un produit en croix pour trouver la longueur inconnue.</p>
            
            <div class="example-box">
                <h4>💡 Exemple</h4>
                <p>Dans un triangle ABC, M est sur [AB], N est sur [AC] et (MN) est parallèle à (BC).</p>
                <p>Si AM = 4 cm, AB = 6 cm et BC = 9 cm, calculons MN.</p>
                <p><strong>Solution :</strong></p>
                <p>AM/AB = MN/BC</p>
                <p>4/6 = MN/9</p>
                <p>MN = (4 × 9) / 6 = 36/6 = 6 cm</p>
            </div>
            
            <h3>⚠️ Points d'attention</h3>
            <p>• Vérifie toujours que les droites sont bien parallèles.</p>
            <p>• Fais attention à l'ordre des points dans les rapports.</p>
            <p>• N'oublie pas les unités dans ta réponse finale.</p>
        `
    },
    
    'pythagore': {
        title: 'Théorème de Pythagore',
        content: `
            <h2>📐 Théorème de Pythagore</h2>
            
            <h3>🎯 Qu'est-ce que le théorème de Pythagore ?</h3>
            <p>
                Le théorème de Pythagore est une règle mathématique qui établit une relation entre les longueurs 
                des côtés d'un triangle rectangle. C'est l'un des théorèmes les plus célèbres des mathématiques !
            </p>
            
            <h3>📐 Énoncé du théorème</h3>
            <p>
                Dans un triangle rectangle, le carré de l'hypoténuse (le côté le plus long, opposé à l'angle droit) 
                est égal à la somme des carrés des deux autres côtés.
            </p>
            
            <div class="formula-box">
                Si ABC est rectangle en A : BC² = AB² + AC²
            </div>
            
            <h3>📝 Comment l'utiliser ?</h3>
            <p><strong>Cas 1 : Calculer l'hypoténuse</strong></p>
            <p>Si tu connais les deux petits côtés (AB et AC), tu peux calculer l'hypoténuse (BC) :</p>
            <p>BC = √(AB² + AC²)</p>
            
            <p><strong>Cas 2 : Calculer un côté de l'angle droit</strong></p>
            <p>Si tu connais l'hypoténuse (BC) et un côté (AB), tu peux calculer l'autre côté (AC) :</p>
            <p>AC = √(BC² - AB²)</p>
            
            <div class="example-box">
                <h4>💡 Exemple 1 : Calculer l'hypoténuse</h4>
                <p>Triangle ABC rectangle en A avec AB = 3 cm et AC = 4 cm.</p>
                <p><strong>Solution :</strong></p>
                <p>BC² = AB² + AC²</p>
                <p>BC² = 3² + 4² = 9 + 16 = 25</p>
                <p>BC = √25 = 5 cm</p>
            </div>
            
            <div class="example-box">
                <h4>💡 Exemple 2 : Calculer un côté</h4>
                <p>Triangle DEF rectangle en E avec DF = 13 cm et DE = 5 cm.</p>
                <p><strong>Solution :</strong></p>
                <p>DF² = DE² + EF²</p>
                <p>13² = 5² + EF²</p>
                <p>169 = 25 + EF²</p>
                <p>EF² = 169 - 25 = 144</p>
                <p>EF = √144 = 12 cm</p>
            </div>
            
            <h3>⚠️ Points d'attention</h3>
            <p>• Le théorème ne fonctionne que pour les triangles rectangles !</p>
            <p>• L'hypoténuse est toujours le côté le plus long.</p>
            <p>• Pense à prendre la racine carrée à la fin du calcul.</p>
        `
    },
    
    'calcul-litteral': {
        title: 'Calculs Littéraux',
        content: `
            <h2>🔤 Calculs Littéraux</h2>
            
            <h3>🎯 Qu'est-ce qu'un calcul littéral ?</h3>
            <p>
                Le calcul littéral consiste à effectuer des opérations mathématiques avec des lettres (x, y, a, b...) 
                qui représentent des nombres. C'est la base de l'algèbre !
            </p>
            
            <h3>📝 Réduire une expression</h3>
            <p>
                Réduire une expression, c'est regrouper les termes semblables pour simplifier l'écriture.
            </p>
            
            <div class="example-box">
                <h4>💡 Exemple</h4>
                <p>3x + 5x - 2x = (3 + 5 - 2)x = 6x</p>
                <p>7a + 3 - 2a + 5 = (7a - 2a) + (3 + 5) = 5a + 8</p>
            </div>
            
            <h3>📝 Développer une expression</h3>
            <p>
                Développer, c'est transformer un produit en somme en utilisant la distributivité.
            </p>
            
            <div class="formula-box">
                k(a + b) = k × a + k × b
            </div>
            
            <div class="example-box">
                <h4>💡 Exemples</h4>
                <p>3(x + 5) = 3 × x + 3 × 5 = 3x + 15</p>
                <p>-2(4x - 3) = -2 × 4x + (-2) × (-3) = -8x + 6</p>
                <p>5(2x + 3) - 2(x - 1) = 10x + 15 - 2x + 2 = 8x + 17</p>
            </div>
            
            <h3>📝 Factoriser une expression</h3>
            <p>
                Factoriser, c'est l'inverse de développer : transformer une somme en produit en mettant un facteur commun en évidence.
            </p>
            
            <div class="example-box">
                <h4>💡 Exemples</h4>
                <p>6x + 9 = 3 × 2x + 3 × 3 = 3(2x + 3)</p>
                <p>4x² + 8x = 4x × x + 4x × 2 = 4x(x + 2)</p>
            </div>
            
            <h3>⚠️ Points d'attention</h3>
            <p>• Attention aux signes, surtout avec les moins !</p>
            <p>• x × x s'écrit x² (et non 2x)</p>
            <p>• On ne peut additionner que des termes semblables (3x + 2y ne se réduit pas)</p>
        `
    },
    
    'fractions': {
        title: 'Calculs sur les Fractions',
        content: `
            <h2>➗ Calculs sur les Fractions</h2>
            
            <h3>🎯 Qu'est-ce qu'une fraction ?</h3>
            <p>
                Une fraction représente une division : a/b signifie "a divisé par b". 
                Le nombre du haut (a) est le numérateur, celui du bas (b) est le dénominateur.
            </p>
            
            <h3>➕ Addition et soustraction de fractions</h3>
            <p>
                Pour additionner ou soustraire des fractions, il faut qu'elles aient le même dénominateur.
            </p>
            
            <div class="formula-box">
                a/c + b/c = (a + b)/c
            </div>
            
            <div class="example-box">
                <h4>💡 Exemple avec même dénominateur</h4>
                <p>3/7 + 2/7 = (3 + 2)/7 = 5/7</p>
                <p>5/9 - 2/9 = (5 - 2)/9 = 3/9 = 1/3</p>
            </div>
            
            <div class="example-box">
                <h4>💡 Exemple avec dénominateurs différents</h4>
                <p>1/3 + 1/4</p>
                <p>On cherche un dénominateur commun : 12</p>
                <p>1/3 = 4/12 et 1/4 = 3/12</p>
                <p>Donc 1/3 + 1/4 = 4/12 + 3/12 = 7/12</p>
            </div>
            
            <h3>✖️ Multiplication de fractions</h3>
            <p>
                Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux.
            </p>
            
            <div class="formula-box">
                a/b × c/d = (a × c)/(b × d)
            </div>
            
            <div class="example-box">
                <h4>💡 Exemple</h4>
                <p>2/3 × 5/7 = (2 × 5)/(3 × 7) = 10/21</p>
                <p>3/4 × 2/5 = (3 × 2)/(4 × 5) = 6/20 = 3/10</p>
            </div>
            
            <h3>➗ Division de fractions</h3>
            <p>
                Pour diviser par une fraction, on multiplie par son inverse.
            </p>
            
            <div class="formula-box">
                a/b ÷ c/d = a/b × d/c = (a × d)/(b × c)
            </div>
            
            <div class="example-box">
                <h4>💡 Exemple</h4>
                <p>2/3 ÷ 5/7 = 2/3 × 7/5 = (2 × 7)/(3 × 5) = 14/15</p>
                <p>4/5 ÷ 2/3 = 4/5 × 3/2 = (4 × 3)/(5 × 2) = 12/10 = 6/5</p>
            </div>
            
            <h3>⚠️ Points d'attention</h3>
            <p>• Pour additionner/soustraire : même dénominateur obligatoire !</p>
            <p>• Pour multiplier : on multiplie numérateur par numérateur, dénominateur par dénominateur.</p>
            <p>• Pour diviser : on multiplie par l'inverse.</p>
            <p>• Simplifie toujours ta fraction finale si possible.</p>
        `
    }
};

// ===== DONNÉES DES QUIZ =====
const quizData = {
    "thales": {
        "facile": [
            {
                "question": "Triangle ABC, M ∈ [AB], N ∈ [AC] et (MN) // (BC). On donne AM = 3 cm, AB = 7,5 cm et AN = 4 cm. Calcule AC.",
                "options": [
                    "8 cm",
                    "9,5 cm",
                    "10 cm",
                    "12,5 cm"
                ],
                "correct": 2,
                "explanation": "D'après Thalès : AM/AB = AN/AC donc 3/7,5 = 4/AC. AC = (4 × 7,5)/3 = 30/3 = 10 cm."
            },
            {
                "question": "Triangle ABC, M ∈ [AB], N ∈ [AC] et (MN) // (BC). On donne AB = 12 cm, AM = 9 cm et BC = 20 cm. Calcule MN.",
                "options": [
                    "15 cm",
                    "12 cm",
                    "16 cm",
                    "18 cm"
                ],
                "correct": 0,
                "explanation": "AM/AB = MN/BC donc 9/12 = MN/20. MN = (9 × 20)/12 = 180/12 = 15 cm."
            },
            {
                "question": "Triangle ABC, M ∈ [AB], N ∈ [AC] et (MN) // (BC). On donne AM = 5 cm, MB = 3 cm et AN = 6 cm. Calcule AC.",
                "options": [
                    "9 cm",
                    "10 cm",
                    "10,4 cm",
                    "9,6 cm"
                ],
                "correct": 3,
                "explanation": "AB = AM + MB = 5 + 3 = 8 cm. AM/AB = AN/AC donc 5/8 = 6/AC. AC = (6 × 8)/5 = 48/5 = 9,6 cm."
            },
            {
                "question": "Le triangle AMN est une réduction du triangle ABC de rapport 2/5 (avec (MN) // (BC)). Le périmètre de ABC est 45 cm. Quel est le périmètre de AMN ?",
                "options": [
                    "20 cm",
                    "18 cm",
                    "22,5 cm",
                    "27 cm"
                ],
                "correct": 1,
                "explanation": "Toutes les longueurs sont multipliées par 2/5. Périmètre de AMN = 45 × 2/5 = 90/5 = 18 cm."
            },
            {
                "question": "Dans un triangle ABC avec M ∈ [AB], N ∈ [AC] et (MN) // (BC), quelle égalité est CORRECTE ?",
                "options": [
                    "AM/AB = AN/NC",
                    "AM/MB = MN/BC",
                    "AM/AB = MN/BC",
                    "AB/AM = AN/AC"
                ],
                "correct": 2,
                "explanation": "Thalès donne AM/AB = AN/AC = MN/BC. Les trois autres égalités mélangent des longueurs qui ne se correspondent pas (NC, MB) ou inversent un seul rapport."
            }
        ],
        "moyen": [
            {
                "question": "Les droites (BD) et (CE) se coupent en A, avec A entre B et D, et entre C et E. (BC) // (DE). On donne AB = 4 cm, AD = 10 cm et BC = 5 cm. Calcule DE.",
                "options": [
                    "10 cm",
                    "12,5 cm",
                    "15 cm",
                    "20 cm"
                ],
                "correct": 1,
                "explanation": "Configuration « papillon » : AB/AD = BC/DE donc 4/10 = 5/DE. DE = (5 × 10)/4 = 50/4 = 12,5 cm."
            },
            {
                "question": "Triangle ABC, M ∈ [AB], N ∈ [AC], (MN) // (BC). On donne AM = x, AB = x + 4, AN = 6 et AC = 10. Quelle est la valeur de x ?",
                "options": [
                    "4",
                    "5",
                    "8",
                    "6"
                ],
                "correct": 3,
                "explanation": "AM/AB = AN/AC donc x/(x + 4) = 6/10. Produit en croix : 10x = 6(x + 4) = 6x + 24, donc 4x = 24 et x = 6. Vérification : 6/10 = 6/10 ✓."
            },
            {
                "question": "AM = 3 cm, AB = 5 cm, AN = 4,5 cm, AC = 7,5 cm, avec M ∈ [AB] et N ∈ [AC]. Les droites (MN) et (BC) sont-elles parallèles ?",
                "options": [
                    "Oui, car AM/AB = AN/AC = 0,6 (réciproque de Thalès)",
                    "Non, car AM ≠ AN",
                    "Oui, car le triangle est rectangle",
                    "On ne peut pas savoir"
                ],
                "correct": 0,
                "explanation": "AM/AB = 3/5 = 0,6 et AN/AC = 4,5/7,5 = 0,6. Les rapports sont égaux et les points sont alignés dans le même ordre : d'après la réciproque de Thalès, (MN) // (BC)."
            },
            {
                "question": "ABC est un triangle d'aire 45 cm². M ∈ [AB], N ∈ [AC], (MN) // (BC) et AM/AB = 2/3. Quelle est l'aire de AMN ?",
                "options": [
                    "30 cm²",
                    "20 cm²",
                    "15 cm²",
                    "25 cm²"
                ],
                "correct": 1,
                "explanation": "Les longueurs sont multipliées par 2/3, donc les aires sont multipliées par (2/3)² = 4/9. Aire(AMN) = 45 × 4/9 = 20 cm²."
            },
            {
                "question": "Trapèze ABCD avec (AB) // (CD). Ses diagonales se coupent en O. On donne OA = 3 cm, OC = 5 cm et OB = 4,2 cm. Calcule OD.",
                "options": [
                    "6 cm",
                    "7,5 cm",
                    "8,4 cm",
                    "7 cm"
                ],
                "correct": 3,
                "explanation": "(AB) // (CD) : OA/OC = OB/OD donc 3/5 = 4,2/OD. OD = (4,2 × 5)/3 = 21/3 = 7 cm."
            }
        ],
        "difficile": [
            {
                "question": "Triangle ABC, M ∈ [AB], N ∈ [AC], (MN) // (BC). On donne AM = x, MB = 3, AN = 4 et NC = 5. Quelle est la valeur de x ?",
                "options": [
                    "2,4",
                    "2",
                    "3",
                    "3,6"
                ],
                "correct": 0,
                "explanation": "AM/AB = AN/AC donc x/(x + 3) = 4/9. 9x = 4(x + 3) = 4x + 12, donc 5x = 12 et x = 2,4. (On peut aussi utiliser AM/MB = AN/NC : x/3 = 4/5, soit x = 2,4.)"
            },
            {
                "question": "Triangle ABC rectangle en A, AB = 9 cm, AC = 12 cm. M ∈ [AB] avec AM = 3 cm, N ∈ [AC] et (MN) // (BC). Quel est le périmètre du triangle AMN ?",
                "options": [
                    "15 cm",
                    "18 cm",
                    "12 cm",
                    "36 cm"
                ],
                "correct": 2,
                "explanation": "Pythagore : BC² = 9² + 12² = 225 donc BC = 15 cm. Rapport de réduction : AM/AB = 3/9 = 1/3. Donc AN = 4 cm et MN = 5 cm. Périmètre = 3 + 4 + 5 = 12 cm."
            },
            {
                "question": "Trapèze ABCD avec (AB) // (CD), AB = 15 cm, CD = 6 cm. Les diagonales se coupent en O et AC = 14 cm. Calcule OA.",
                "options": [
                    "8 cm",
                    "9 cm",
                    "10 cm",
                    "11 cm"
                ],
                "correct": 2,
                "explanation": "Thalès : OA/OC = AB/CD = 15/6 = 5/2. Donc OA = (5/7) × AC = (5/7) × 14 = 10 cm (et OC = 4 cm)."
            },
            {
                "question": "Triangle ABC, M et P ∈ [AB], (MN) // (BC) et (PQ) // (BC) avec N, Q ∈ [AC]. On donne AM = 4, AB = 10, MN = 6 et AP = 7. Calcule PQ.",
                "options": [
                    "10,5",
                    "9",
                    "10",
                    "11"
                ],
                "correct": 0,
                "explanation": "Avec (MN) : AM/AB = MN/BC donc 4/10 = 6/BC, BC = 15. Avec (PQ) : AP/AB = PQ/BC donc 7/10 = PQ/15, PQ = (7 × 15)/10 = 10,5."
            },
            {
                "question": "Triangle ABC, D ∈ [AB], E ∈ [AC], (DE) // (BC). On donne AD = 2 cm, DB = 3 cm et l'aire de ADE = 12 cm². Quelle est l'aire du trapèze DBCE ?",
                "options": [
                    "48 cm²",
                    "60 cm²",
                    "75 cm²",
                    "63 cm²"
                ],
                "correct": 3,
                "explanation": "AB = 2 + 3 = 5 cm, donc AB/AD = 5/2. Aire(ABC) = 12 × (5/2)² = 12 × 25/4 = 75 cm². Trapèze = Aire(ABC) − Aire(ADE) = 75 − 12 = 63 cm²."
            }
        ]
    },
    "pythagore": {
        "facile": [
            {
                "question": "Un triangle rectangle a une hypoténuse de 17 cm et un côté de l'angle droit de 8 cm. Quelle est la longueur de l'autre côté ?",
                "options": [
                    "9 cm",
                    "15 cm",
                    "12 cm",
                    "25 cm"
                ],
                "correct": 1,
                "explanation": "c² = 17² − 8² = 289 − 64 = 225 donc c = √225 = 15 cm."
            },
            {
                "question": "Parmi ces triplets de longueurs (en cm), lequel correspond à un triangle rectangle ?",
                "options": [
                    "6 ; 8 ; 11",
                    "7 ; 9 ; 12",
                    "9 ; 12 ; 15",
                    "5 ; 10 ; 12"
                ],
                "correct": 2,
                "explanation": "9² + 12² = 81 + 144 = 225 = 15² ✓. Pour les autres : 6² + 8² = 100 ≠ 121 ; 7² + 9² = 130 ≠ 144 ; 5² + 10² = 125 ≠ 144."
            },
            {
                "question": "Un rectangle mesure 24 cm sur 7 cm. Quelle est la longueur de sa diagonale ?",
                "options": [
                    "17 cm",
                    "25 cm",
                    "24,5 cm",
                    "31 cm"
                ],
                "correct": 1,
                "explanation": "d² = 24² + 7² = 576 + 49 = 625 donc d = √625 = 25 cm."
            },
            {
                "question": "Une échelle de 2,5 m est appuyée contre un mur vertical. Son pied est à 1,5 m du mur. À quelle hauteur le haut de l'échelle touche-t-il le mur ?",
                "options": [
                    "1 m",
                    "2,5 m",
                    "4 m",
                    "2 m"
                ],
                "correct": 3,
                "explanation": "h² = 2,5² − 1,5² = 6,25 − 2,25 = 4 donc h = √4 = 2 m."
            },
            {
                "question": "Un losange a des diagonales de 12 cm et 16 cm. Quelle est la longueur de son côté ?",
                "options": [
                    "10 cm",
                    "8 cm",
                    "14 cm",
                    "20 cm"
                ],
                "correct": 0,
                "explanation": "Les diagonales d'un losange sont perpendiculaires et se coupent en leur milieu : on obtient un triangle rectangle de côtés 6 et 8. Côté² = 6² + 8² = 100 donc côté = 10 cm."
            }
        ],
        "moyen": [
            {
                "question": "Un triangle isocèle a deux côtés de 13 cm et une base de 10 cm. Quelle est son aire ?",
                "options": [
                    "65 cm²",
                    "60 cm²",
                    "120 cm²",
                    "130 cm²"
                ],
                "correct": 1,
                "explanation": "La hauteur coupe la base en son milieu (5 cm) : h² = 13² − 5² = 169 − 25 = 144, h = 12 cm. Aire = (10 × 12)/2 = 60 cm²."
            },
            {
                "question": "Dans un triangle rectangle, les côtés de l'angle droit mesurent 4 cm et 6 cm. Quelle est la longueur de l'hypoténuse ?",
                "options": [
                    "10 cm",
                    "√20 ≈ 4,5 cm",
                    "52 cm",
                    "√52 ≈ 7,2 cm"
                ],
                "correct": 3,
                "explanation": "h² = 4² + 6² = 16 + 36 = 52 donc h = √52 ≈ 7,2 cm. Ne confonds pas h² (52) et h, et n'additionne pas simplement 4 + 6."
            },
            {
                "question": "Quelle est la hauteur d'un triangle équilatéral de côté 10 cm, arrondie au dixième ?",
                "options": [
                    "8,7 cm",
                    "7,5 cm",
                    "9,5 cm",
                    "10 cm"
                ],
                "correct": 0,
                "explanation": "La hauteur coupe la base en son milieu (5 cm) : h² = 10² − 5² = 75, donc h = √75 ≈ 8,66, soit 8,7 cm."
            },
            {
                "question": "Un randonneur marche 9 km vers l'ouest, puis 12 km vers le sud. Il revient ensuite à son point de départ en ligne droite. Quelle distance totale a-t-il parcourue ?",
                "options": [
                    "21 km",
                    "30 km",
                    "36 km",
                    "45 km"
                ],
                "correct": 2,
                "explanation": "Le retour en ligne droite est l'hypoténuse : d² = 9² + 12² = 225 donc d = 15 km. Total = 9 + 12 + 15 = 36 km."
            },
            {
                "question": "Dans un triangle ABC : AB = 7,5 cm, AC = 10 cm et BC = 12,5 cm. Que peut-on dire ?",
                "options": [
                    "Il est rectangle en B",
                    "Il est rectangle en C",
                    "Il est rectangle en A",
                    "Il n'est pas rectangle"
                ],
                "correct": 2,
                "explanation": "BC² = 12,5² = 156,25 et AB² + AC² = 56,25 + 100 = 156,25. L'égalité est vérifiée : d'après la réciproque de Pythagore, le triangle est rectangle en A (sommet opposé au plus grand côté [BC])."
            }
        ],
        "difficile": [
            {
                "question": "Trapèze rectangle ABCD : (AB) // (CD), angles droits en A et D. AB = 14 cm, CD = 8 cm et AD = 8 cm. Calcule BC.",
                "options": [
                    "10 cm",
                    "6 cm",
                    "12 cm",
                    "14 cm"
                ],
                "correct": 0,
                "explanation": "On trace la hauteur [CH] avec H ∈ [AB] : AH = CD = 8, donc HB = 14 − 8 = 6 cm et CH = AD = 8 cm. Dans CHB rectangle en H : BC² = 6² + 8² = 100 donc BC = 10 cm."
            },
            {
                "question": "Triangle ABC : AB = 13 cm, AC = 15 cm. H est le pied de la hauteur issue de A sur [BC] (H ∈ [BC]) et AH = 12 cm. Calcule BC.",
                "options": [
                    "12 cm",
                    "18 cm",
                    "28 cm",
                    "14 cm"
                ],
                "correct": 3,
                "explanation": "ABH rectangle en H : BH² = 13² − 12² = 25 donc BH = 5. ACH rectangle en H : CH² = 15² − 12² = 81 donc CH = 9. BC = BH + CH = 5 + 9 = 14 cm."
            },
            {
                "question": "Un triangle rectangle a des côtés de l'angle droit de longueurs x et x + 7 (en cm), et une hypoténuse de 13 cm. Quelle est la valeur de x ?",
                "options": [
                    "3",
                    "5",
                    "6",
                    "7"
                ],
                "correct": 1,
                "explanation": "On cherche x tel que x² + (x + 7)² = 13² = 169. Pour x = 5 : 25 + 144 = 169 ✓. Pour x = 3 : 9 + 100 = 109 ; x = 6 : 36 + 169 = 205 ; x = 7 : 49 + 196 = 245. Le triangle est un 5-12-13."
            },
            {
                "question": "Un triangle isocèle ABC a pour côtés AB = AC = 17 cm et BC = 30 cm. Quelle est son aire ?",
                "options": [
                    "136 cm²",
                    "240 cm²",
                    "120 cm²",
                    "255 cm²"
                ],
                "correct": 2,
                "explanation": "La hauteur issue de A tombe au milieu de [BC] : BH = 15 cm. AH² = 17² − 15² = 289 − 225 = 64 donc AH = 8 cm. Aire = (30 × 8)/2 = 120 cm²."
            },
            {
                "question": "Une échelle de 5 m est appuyée contre un mur, son pied à 3 m du mur. Son sommet glisse de 1 m vers le bas. De combien le pied s'éloigne-t-il du mur ?",
                "options": [
                    "0,5 m",
                    "1 m",
                    "1,5 m",
                    "2 m"
                ],
                "correct": 1,
                "explanation": "Au départ : hauteur = √(25 − 9) = 4 m. Après glissement : hauteur 3 m, donc distance au mur = √(25 − 9) = 4 m. Le pied passe de 3 m à 4 m : il s'éloigne de 1 m."
            }
        ]
    },
    "calcul-litteral": {
        "facile": [
            {
                "question": "Développe et réduis : 4(x + 3) − 2(x − 5)",
                "options": [
                    "2x + 2",
                    "6x + 22",
                    "2x − 2",
                    "2x + 22"
                ],
                "correct": 3,
                "explanation": "4(x + 3) − 2(x − 5) = 4x + 12 − 2x + 10 = (4x − 2x) + (12 + 10) = 2x + 22. Attention : −2 × (−5) = +10."
            },
            {
                "question": "Factorise complètement : 12x + 18",
                "options": [
                    "6(2x + 3)",
                    "6(2x + 18)",
                    "12(x + 6)",
                    "3(4x + 3)"
                ],
                "correct": 0,
                "explanation": "Le plus grand facteur commun de 12 et 18 est 6. 12x + 18 = 6 × 2x + 6 × 3 = 6(2x + 3)."
            },
            {
                "question": "Réduis : 5x² − 3x + 2x² + 7x − 4",
                "options": [
                    "7x⁴ + 4x − 4",
                    "7x² + 4x − 4",
                    "7x² + 10x − 4",
                    "10x² + 4x − 4"
                ],
                "correct": 1,
                "explanation": "On regroupe les termes semblables : (5x² + 2x²) + (−3x + 7x) − 4 = 7x² + 4x − 4. Les x² et les x ne se mélangent pas."
            },
            {
                "question": "Développe et réduis : (x + 4)(x + 5)",
                "options": [
                    "x² + 20",
                    "x² + 9x + 9",
                    "2x + 9",
                    "x² + 9x + 20"
                ],
                "correct": 3,
                "explanation": "Double distributivité : (x + 4)(x + 5) = x × x + x × 5 + 4 × x + 4 × 5 = x² + 5x + 4x + 20 = x² + 9x + 20."
            },
            {
                "question": "Calcule la valeur de 3x² − 2x + 1 pour x = −2.",
                "options": [
                    "17",
                    "9",
                    "−7",
                    "15"
                ],
                "correct": 0,
                "explanation": "3 × (−2)² − 2 × (−2) + 1 = 3 × 4 + 4 + 1 = 12 + 4 + 1 = 17. Attention : (−2)² = +4 et −2 × (−2) = +4."
            }
        ],
        "moyen": [
            {
                "question": "Développe et réduis : (2x − 3)(x + 5)",
                "options": [
                    "2x² + 13x − 15",
                    "2x² + 7x + 15",
                    "2x² + 7x − 15",
                    "2x² − 7x − 15"
                ],
                "correct": 2,
                "explanation": "(2x − 3)(x + 5) = 2x² + 10x − 3x − 15 = 2x² + 7x − 15."
            },
            {
                "question": "Développe et réduis : (3x + 2)(x − 4) − 2x(x − 1)",
                "options": [
                    "x² − 12x − 8",
                    "5x² − 8x − 8",
                    "x² − 8x − 8",
                    "x² − 8x + 8"
                ],
                "correct": 2,
                "explanation": "(3x + 2)(x − 4) = 3x² − 12x + 2x − 8 = 3x² − 10x − 8. Puis −2x(x − 1) = −2x² + 2x. Total : x² − 8x − 8."
            },
            {
                "question": "Factorise : (x + 2)(3x − 1) + (x + 2)(x + 5)",
                "options": [
                    "(x + 2)(4x + 4)",
                    "(x + 2)(4x + 6)",
                    "(x + 2)(2x + 4)",
                    "(x + 2)(3x + 4)"
                ],
                "correct": 0,
                "explanation": "Le facteur commun est (x + 2) : (x + 2)[(3x − 1) + (x + 5)] = (x + 2)(4x + 4). On peut même écrire 4(x + 1)(x + 2)."
            },
            {
                "question": "Résous l'équation : 3(x − 2) = 2(x + 1) + 5",
                "options": [
                    "x = 1",
                    "x = 7",
                    "x = −13",
                    "x = 13"
                ],
                "correct": 3,
                "explanation": "3x − 6 = 2x + 2 + 5 = 2x + 7. On isole x : 3x − 2x = 7 + 6 donc x = 13. Vérification : 3 × 11 = 33 et 2 × 14 + 5 = 33 ✓."
            },
            {
                "question": "Un rectangle a pour longueur 3x + 2 et pour largeur x − 1. Quel est son périmètre ?",
                "options": [
                    "4x + 1",
                    "8x + 2",
                    "8x − 2",
                    "3x² − x − 2"
                ],
                "correct": 1,
                "explanation": "Périmètre = 2 × (longueur + largeur) = 2 × [(3x + 2) + (x − 1)] = 2(4x + 1) = 8x + 2. (3x² − x − 2 est l'aire, pas le périmètre.)"
            }
        ],
        "difficile": [
            {
                "question": "Développe et réduis : (2x + 1)(3x − 2) − (x − 4)(x + 4)",
                "options": [
                    "5x² − x − 18",
                    "5x² + x + 14",
                    "5x² − x + 14",
                    "7x² − x − 14"
                ],
                "correct": 2,
                "explanation": "(2x + 1)(3x − 2) = 6x² − 4x + 3x − 2 = 6x² − x − 2. (x − 4)(x + 4) = x² + 4x − 4x − 16 = x² − 16. Donc 6x² − x − 2 − (x² − 16) = 5x² − x + 14. Attention au signe de −(−16)."
            },
            {
                "question": "Factorise : 9x² − 6x",
                "options": [
                    "3x(3x + 2)",
                    "3x(3x − 2)",
                    "9x(x − 6)",
                    "3(3x² − 6x)"
                ],
                "correct": 1,
                "explanation": "Le plus grand facteur commun est 3x. 9x² − 6x = 3x × 3x − 3x × 2 = 3x(3x − 2)."
            },
            {
                "question": "Résous l'équation : (x + 3)(x − 2) = x² + 12",
                "options": [
                    "x = 6",
                    "x = 12",
                    "x = −18",
                    "x = 18"
                ],
                "correct": 3,
                "explanation": "(x + 3)(x − 2) = x² − 2x + 3x − 6 = x² + x − 6. L'équation devient x² + x − 6 = x² + 12, donc x = 18. Vérification : 21 × 16 = 336 et 18² + 12 = 336 ✓."
            },
            {
                "question": "Réduis A = (2x − 1)(x + 3) − 2x², puis calcule A pour x = −1.",
                "options": [
                    "−8",
                    "8",
                    "2",
                    "−2"
                ],
                "correct": 0,
                "explanation": "(2x − 1)(x + 3) = 2x² + 6x − x − 3 = 2x² + 5x − 3. Donc A = 5x − 3. Pour x = −1 : A = −5 − 3 = −8."
            },
            {
                "question": "Je pense à un nombre, je le multiplie par 3, j'ajoute 5, puis je multiplie le tout par 2. J'obtiens 2 de plus que 8 fois le nombre de départ. Quel est ce nombre ?",
                "options": [
                    "2",
                    "4",
                    "6",
                    "8"
                ],
                "correct": 1,
                "explanation": "On note x le nombre : 2(3x + 5) = 8x + 2, soit 6x + 10 = 8x + 2, donc 2x = 8 et x = 4. Vérification : 2 × (12 + 5) = 34 et 8 × 4 + 2 = 34 ✓."
            }
        ]
    },
    "fractions": {
        "facile": [
            {
                "question": "Calcule : 3/4 + 5/6",
                "options": [
                    "8/10",
                    "8/24",
                    "4/3",
                    "19/12"
                ],
                "correct": 3,
                "explanation": "Dénominateur commun : 12. 3/4 = 9/12 et 5/6 = 10/12. Donc 9/12 + 10/12 = 19/12."
            },
            {
                "question": "Calcule : 7/8 − 1/3",
                "options": [
                    "13/24",
                    "6/5",
                    "6/24",
                    "4/5"
                ],
                "correct": 0,
                "explanation": "Dénominateur commun : 24. 7/8 = 21/24 et 1/3 = 8/24. Donc 21/24 − 8/24 = 13/24."
            },
            {
                "question": "Calcule et simplifie : 5/6 × 9/10",
                "options": [
                    "14/16",
                    "45/16",
                    "3/4",
                    "2/3"
                ],
                "correct": 2,
                "explanation": "5/6 × 9/10 = 45/60. On simplifie en divisant par 15 : 45/60 = 3/4."
            },
            {
                "question": "Calcule : 2/3 ÷ 4/9",
                "options": [
                    "8/27",
                    "2/3",
                    "3/2",
                    "6/5"
                ],
                "correct": 2,
                "explanation": "2/3 ÷ 4/9 = 2/3 × 9/4 = 18/12 = 3/2."
            },
            {
                "question": "Simplifie au maximum : 84/126",
                "options": [
                    "2/3",
                    "3/4",
                    "42/63",
                    "4/6"
                ],
                "correct": 0,
                "explanation": "PGCD(84 ; 126) = 42. 84/126 = (84 ÷ 42)/(126 ÷ 42) = 2/3. (42/63 et 4/6 ne sont pas entièrement simplifiées.)"
            }
        ],
        "moyen": [
            {
                "question": "Calcule : (1/2 − 1/3) × 12/5",
                "options": [
                    "5/6",
                    "1/6",
                    "12/5",
                    "2/5"
                ],
                "correct": 3,
                "explanation": "Parenthèse d'abord : 1/2 − 1/3 = 3/6 − 2/6 = 1/6. Puis 1/6 × 12/5 = 12/30 = 2/5."
            },
            {
                "question": "Calcule : 1/2 + 3/4 ÷ 9/8",
                "options": [
                    "10/9",
                    "7/6",
                    "5/4",
                    "7/8"
                ],
                "correct": 1,
                "explanation": "La division est prioritaire sur l'addition : 3/4 ÷ 9/8 = 3/4 × 8/9 = 24/36 = 2/3. Puis 1/2 + 2/3 = 3/6 + 4/6 = 7/6."
            },
            {
                "question": "Un réservoir est rempli aux 3/4. On y prélève les 2/3 de son contenu. Quelle fraction de la capacité totale reste-t-il ?",
                "options": [
                    "1/2",
                    "5/12",
                    "1/4",
                    "3/4"
                ],
                "correct": 2,
                "explanation": "Il reste 1 − 2/3 = 1/3 du contenu. Donc 1/3 de 3/4 = 1/3 × 3/4 = 3/12 = 1/4 de la capacité."
            },
            {
                "question": "Calcule : 3/4 − 2/3 × 3/8",
                "options": [
                    "1/32",
                    "1/2",
                    "3/8",
                    "5/8"
                ],
                "correct": 1,
                "explanation": "La multiplication est prioritaire : 2/3 × 3/8 = 6/24 = 1/4. Puis 3/4 − 1/4 = 2/4 = 1/2."
            },
            {
                "question": "Quelle fraction est comprise entre 2/5 et 1/2 ?",
                "options": [
                    "3/10",
                    "11/20",
                    "3/5",
                    "9/20"
                ],
                "correct": 3,
                "explanation": "On met tout sur 20 : 2/5 = 8/20 et 1/2 = 10/20. La seule fraction strictement entre les deux est 9/20."
            }
        ],
        "difficile": [
            {
                "question": "Calcule : (2/3 + 3/4) ÷ (5/6 − 1/4)",
                "options": [
                    "17/7",
                    "7/17",
                    "5/6",
                    "17/12"
                ],
                "correct": 0,
                "explanation": "2/3 + 3/4 = 8/12 + 9/12 = 17/12. 5/6 − 1/4 = 10/12 − 3/12 = 7/12. Donc 17/12 ÷ 7/12 = 17/12 × 12/7 = 17/7."
            },
            {
                "question": "Calcule : 1 − 1/(1 + 1/2)",
                "options": [
                    "1/2",
                    "1/3",
                    "2/3",
                    "1/6"
                ],
                "correct": 1,
                "explanation": "1 + 1/2 = 3/2. Puis 1/(3/2) = 2/3. Enfin 1 − 2/3 = 1/3."
            },
            {
                "question": "Léa dépense 1/3 de son argent au cinéma, puis 1/4 de ce qui lui reste en snack. Il lui reste 18 €. Quelle somme avait-elle au départ ?",
                "options": [
                    "24 €",
                    "30 €",
                    "48 €",
                    "36 €"
                ],
                "correct": 3,
                "explanation": "Après le cinéma, il reste 2/3. Après le snack, il reste 3/4 de 2/3 = 6/12 = 1/2 de la somme. Donc 1/2 de la somme = 18 €, et la somme de départ = 36 €."
            },
            {
                "question": "Calcule : 3/2 − 5/6 × (3/4 − 1/2)",
                "options": [
                    "31/24",
                    "1/6",
                    "7/6",
                    "5/8"
                ],
                "correct": 0,
                "explanation": "Parenthèse : 3/4 − 1/2 = 1/4. Multiplication : 5/6 × 1/4 = 5/24. Soustraction : 3/2 − 5/24 = 36/24 − 5/24 = 31/24."
            },
            {
                "question": "Un élève lit les 2/5 d'un livre le lundi, puis 3/8 du livre le mardi. Il lui reste 72 pages. Combien de pages le livre compte-t-il ?",
                "options": [
                    "240",
                    "288",
                    "320",
                    "360"
                ],
                "correct": 2,
                "explanation": "Lu en tout : 2/5 + 3/8 = 16/40 + 15/40 = 31/40. Reste : 9/40 du livre = 72 pages. 1/40 = 8 pages donc le livre fait 40 × 8 = 320 pages."
            }
        ]
    }
};
