// =====================================================
// ===== MATIÈRE : PHYSIQUE-CHIMIE =====
// =====================================================
// Matière complète : 12 thèmes, cours et quiz.
//
// Le fonctionnement des cours, quiz et résultats utilise le moteur commun.
registerSubject({
    id: 'physique-chimie',
    label: 'Physique-Chimie',     // nom complet (historique, accessibilité)
    tabLabel: 'Phys-Chimie',      // libellé court sous l'icône de la barre d'onglets
    mark: 'Φ',                    // pastille en haut de l'accueil de la matière
    subtitle: 'Révise la physique-chimie avec des cours et des quiz interactifs !',

    // Matière publiée : les 12 chapitres sont disponibles.

    // Icône de l'onglet : un erlenmeyer
    iconSvg:
        '<path d="M9.5 3.5h5"/>' +
        '<path d="M10.5 3.5v6L5.1 18.6A1.6 1.6 0 0 0 6.5 21h11a1.6 1.6 0 0 0 1.4-2.4L13.5 9.5v-6"/>' +
        '<path d="M7.7 15h8.6"/>',

    // Couleur de la matière : bleu-cyan
    accent: { c1: '#0E7490', c2: '#0369A1', rgb: '14, 116, 144', textLight: '#0B6580', textDark: '#67E8F9' },

    courses: {
  "etats-matiere": {
    "title": "États et changements d’état",
    "content": "<h2>📖 États et changements d’état</h2>\n<p>Comprends solide, liquide, gaz et transitions. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Trois états</h3>\n<p>Un solide garde sa forme ; un liquide prend celle du récipient ; un gaz occupe tout l’espace disponible.</p>\n<div class=\"formula-box\">Solide ↔ liquide ↔ gaz</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>La glace fond et devient de l’eau liquide.</p></div>\n<p>⚠️ <strong>À retenir :</strong> La vapeur d’eau est un gaz invisible.</p>\n<h3>🎯 Transitions</h3>\n<p>La fusion passe du solide au liquide ; la vaporisation du liquide au gaz ; la liquéfaction du gaz au liquide.</p>\n<div class=\"formula-box\">Solidification : liquide → solide</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>La buée sur une vitre froide vient de la liquéfaction.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Ne pas confondre évaporation et ébullition.</p>\n<h3>🎯 Température et masse</h3>\n<p>À pression fixée, un corps pur peut changer d’état à température constante ; la masse se conserve.</p>\n<div class=\"formula-box\">Lors d’un changement d’état, la masse totale est conservée.</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>100 g de glace donnent 100 g d’eau si rien ne s’échappe.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Le volume peut changer même si la masse reste la même.</p>"
  },
  "masse-volume": {
    "title": "Masse, volume et masse volumique",
    "content": "<h2>📖 Masse, volume et masse volumique</h2>\n<p>Mesure et compare les propriétés des matériaux. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Mesurer</h3>\n<p>La masse se mesure avec une balance et le volume avec une éprouvette graduée.</p>\n<div class=\"formula-box\">Unités : g, kg ; mL, L, cm³</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>50 mL d’eau occupent 50 cm³.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Lire le bas du ménisque pour un liquide transparent.</p>\n<h3>🎯 Masse volumique</h3>\n<p>Elle relie masse et volume pour un matériau donné.</p>\n<div class=\"formula-box\">ρ = m / V</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>200 g pour 100 cm³ : ρ = 2 g/cm³.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Comparer avec des unités identiques.</p>\n<h3>🎯 Identifier</h3>\n<p>La masse volumique peut aider à identifier une substance pure.</p>\n<div class=\"formula-box\">m = ρ × V</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>ρ = 0,8 g/mL, V = 50 mL : m = 40 g.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Un objet creux peut flotter même si son matériau est dense.</p>"
  },
  "atomes-molecules": {
    "title": "Atomes et molécules",
    "content": "<h2>📖 Atomes et molécules</h2>\n<p>Découvre la matière à l’échelle microscopique. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Atomes</h3>\n<p>La matière est composée de particules ; un élément chimique est défini par son type d’atome.</p>\n<div class=\"formula-box\">H : hydrogène ; O : oxygène ; C : carbone</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>O₂ contient deux atomes d’oxygène.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Ne pas confondre atome et molécule.</p>\n<h3>🎯 Molécules</h3>\n<p>Une molécule est un assemblage d’atomes liés entre eux.</p>\n<div class=\"formula-box\">H₂O : 2 H et 1 O</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>CO₂ : 1 C et 2 O.</p></div>\n<p>⚠️ <strong>À retenir :</strong> L’indice s’applique seulement à l’élément précédent.</p>\n<h3>🎯 Modèles</h3>\n<p>Les modèles moléculaires représentent des assemblages ; ils ne sont pas à l’échelle réelle.</p>\n<div class=\"formula-box\">2 H₂O : 4 H et 2 O au total</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Deux molécules de CO₂ contiennent 2 C et 4 O.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Le coefficient multiplie toute la formule.</p>"
  },
  "transformations-chimiques": {
    "title": "Transformations chimiques",
    "content": "<h2>📖 Transformations chimiques</h2>\n<p>Identifie réactifs, produits et conservation. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Réaction</h3>\n<p>Lors d’une transformation chimique, des réactifs sont consommés et des produits apparaissent.</p>\n<div class=\"formula-box\">réactifs → produits</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Carbone + dioxygène → dioxyde de carbone.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Une dissolution n’est pas forcément une réaction chimique.</p>\n<h3>🎯 Combustion</h3>\n<p>Une combustion nécessite un combustible et un comburant, souvent le dioxygène.</p>\n<div class=\"formula-box\">Triangle du feu : combustible, comburant, énergie d’activation</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Une bougie s’éteint si le dioxygène manque.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Ne jamais expérimenter une combustion sans encadrement.</p>\n<h3>🎯 Conservation</h3>\n<p>Dans un système fermé, les atomes et la masse totale se conservent.</p>\n<div class=\"formula-box\">Masse des réactifs = masse des produits (système fermé)</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>12 g + 32 g de réactifs → 44 g de produits.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Les molécules changent mais pas le nombre d’atomes de chaque élément.</p>"
  },
  "mouvement-vitesse": {
    "title": "Mouvement et vitesse",
    "content": "<h2>📖 Mouvement et vitesse</h2>\n<p>Décris trajectoires, durées et vitesses. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Référentiel</h3>\n<p>Le mouvement dépend de l’objet par rapport auquel on observe.</p>\n<div class=\"formula-box\">Trajectoire rectiligne, circulaire ou curviligne</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Un passager assis est immobile par rapport au train.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Préciser le référentiel.</p>\n<h3>🎯 Vitesse moyenne</h3>\n<p>La vitesse moyenne est la distance parcourue divisée par la durée.</p>\n<div class=\"formula-box\">v = d / t ; d = v × t</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>150 km en 3 h → 50 km/h.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Convertir les minutes en heures.</p>\n<h3>🎯 Variation</h3>\n<p>Un mouvement peut être uniforme, accéléré ou ralenti.</p>\n<div class=\"formula-box\">Vitesse uniforme : même distance pendant des durées égales</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>20 m chaque seconde → mouvement uniforme.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Une trajectoire circulaire peut avoir une vitesse constante en valeur.</p>"
  },
  "forces-interactions": {
    "title": "Forces et interactions",
    "content": "<h2>📖 Forces et interactions</h2>\n<p>Représente les actions et distingue masse et poids. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Interactions</h3>\n<p>Une force modélise une action mécanique de contact ou à distance.</p>\n<div class=\"formula-box\">Une force a direction, sens, intensité et point d’application.</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>La Terre attire un objet : interaction gravitationnelle.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Une force n’est pas une vitesse.</p>\n<h3>🎯 Masse et poids</h3>\n<p>La masse se mesure en kg, le poids est une force en newtons.</p>\n<div class=\"formula-box\">P = m × g ; sur Terre g ≈ 9,8 N/kg</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Pour 2 kg : P ≈ 19,6 N.</p></div>\n<p>⚠️ <strong>À retenir :</strong> La masse ne change pas entre Terre et Lune.</p>\n<h3>🎯 Effets</h3>\n<p>Une action peut déformer un objet ou modifier son mouvement.</p>\n<div class=\"formula-box\">Des forces peuvent se compenser.</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Un livre immobile sur une table subit son poids et l’action du support.</p></div>\n<p>⚠️ <strong>À retenir :</strong> L’immobilité ne signifie pas absence de forces.</p>"
  },
  "circuits-electriques": {
    "title": "Circuits électriques",
    "content": "<h2>📖 Circuits électriques</h2>\n<p>Distingue série, dérivation et sécurité. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Circuit fermé</h3>\n<p>Un courant circule dans un circuit conducteur fermé avec un générateur.</p>\n<div class=\"formula-box\">Interrupteur ouvert : courant interrompu.</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Une lampe s’allume quand le circuit est fermé.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Ne jamais brancher directement les bornes d’une pile.</p>\n<h3>🎯 Série</h3>\n<p>En série, les dipôles sont dans une seule boucle.</p>\n<div class=\"formula-box\">Si une lampe est retirée, toutes s’éteignent.</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Deux lampes en série partagent la tension du générateur.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Ne pas confondre intensité et tension.</p>\n<h3>🎯 Dérivation</h3>\n<p>En dérivation, il existe plusieurs branches.</p>\n<div class=\"formula-box\">Chaque branche peut fonctionner indépendamment.</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Une lampe retirée n’éteint pas forcément l’autre.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Respecter les règles de sécurité électrique.</p>"
  },
  "tension-intensite": {
    "title": "Intensité et tension électriques",
    "content": "<h2>📖 Intensité et tension électriques</h2>\n<p>Mesure les grandeurs des circuits. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Intensité</h3>\n<p>L’intensité caractérise le courant ; elle se mesure en ampères avec un ampèremètre branché en série.</p>\n<div class=\"formula-box\">I en ampères (A)</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>500 mA = 0,5 A.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Ne jamais placer l’ampèremètre directement aux bornes du générateur.</p>\n<h3>🎯 Tension</h3>\n<p>La tension se mesure en volts avec un voltmètre branché en dérivation.</p>\n<div class=\"formula-box\">U en volts (V)</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>1,5 V + 1,5 V = 3 V pour deux piles adaptées en série.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Un voltmètre se branche aux bornes du dipôle.</p>\n<h3>🎯 Lois des circuits</h3>\n<p>En série l’intensité est identique ; en dérivation les intensités des branches s’additionnent.</p>\n<div class=\"formula-box\">I_total = I₁ + I₂ (nœud)</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>0,2 A + 0,3 A = 0,5 A.</p></div>\n<p>⚠️ <strong>À retenir :</strong> En dérivation, les tensions aux bornes des branches sont égales.</p>"
  },
  "loi-ohm": {
    "title": "Résistance et loi d’Ohm",
    "content": "<h2>📖 Résistance et loi d’Ohm</h2>\n<p>Calcule tension, courant et résistance. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Résistance</h3>\n<p>Une résistance limite l’intensité dans un circuit. Son unité est l’ohm.</p>\n<div class=\"formula-box\">R en ohms (Ω)</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Une résistance de 100 Ω est plus grande qu’une de 50 Ω.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Ne pas confondre Ω et A.</p>\n<h3>🎯 Loi d’Ohm</h3>\n<p>Pour un conducteur ohmique, la tension est proportionnelle à l’intensité.</p>\n<div class=\"formula-box\">U = R × I</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>R=20 Ω, I=0,3 A → U=6 V.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Utiliser I en ampères.</p>\n<h3>🎯 Formules inverses</h3>\n<p>Isole la grandeur recherchée.</p>\n<div class=\"formula-box\">I = U / R ; R = U / I</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>U=12 V, I=0,2 A → R=60 Ω.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Une résistance idéale non nulle ne donne pas de division par zéro.</p>"
  },
  "energie-conversions": {
    "title": "Énergie et conversions",
    "content": "<h2>📖 Énergie et conversions</h2>\n<p>Identifie sources, transferts et économies. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Formes</h3>\n<p>L’énergie peut être électrique, thermique, chimique, cinétique ou lumineuse.</p>\n<div class=\"formula-box\">Une conversion change la forme de l’énergie.</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Une lampe transforme de l’énergie électrique en lumière et chaleur.</p></div>\n<p>⚠️ <strong>À retenir :</strong> L’énergie n’est pas créée à partir de rien.</p>\n<h3>🎯 Puissance et énergie</h3>\n<p>La puissance mesure un débit d’énergie.</p>\n<div class=\"formula-box\">E = P × t (Wh si W et h)</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Lampe 10 W pendant 3 h : 30 Wh.</p></div>\n<p>⚠️ <strong>À retenir :</strong> 1 kWh = 1 000 Wh.</p>\n<h3>🎯 Rendement</h3>\n<p>Toute conversion utile s’accompagne souvent de transferts non souhaités.</p>\n<div class=\"formula-box\">rendement = énergie utile / énergie reçue</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>80 J utiles sur 100 J reçus : rendement 80 %.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Le rendement ne dépasse pas 100 %.</p>"
  },
  "lumiere-optique": {
    "title": "Lumière et optique",
    "content": "<h2>📖 Lumière et optique</h2>\n<p>Étudie propagation, ombres et sources. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Sources</h3>\n<p>Une source primaire émet sa lumière ; un objet diffusant renvoie la lumière reçue.</p>\n<div class=\"formula-box\">Le Soleil est une source primaire ; la Lune diffuse.</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Un miroir renvoie la lumière d’une lampe.</p></div>\n<p>⚠️ <strong>À retenir :</strong> La Lune ne produit pas sa propre lumière visible.</p>\n<h3>🎯 Propagation</h3>\n<p>Dans un milieu homogène transparent, la lumière se propage en ligne droite.</p>\n<div class=\"formula-box\">Vitesse dans le vide ≈ 300 000 km/s</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Une ombre se forme quand un obstacle bloque la lumière.</p></div>\n<p>⚠️ <strong>À retenir :</strong> La lumière ne traverse pas un matériau opaque.</p>\n<h3>🎯 Signaux lumineux</h3>\n<p>La lumière permet de transmettre de l’information à distance.</p>\n<div class=\"formula-box\">distance = vitesse × durée</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>En 2 s dans le vide, la lumière parcourt ≈ 600 000 km.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Bien convertir les unités de temps.</p>"
  },
  "sons-signaux": {
    "title": "Sons et signaux sonores",
    "content": "<h2>📖 Sons et signaux sonores</h2>\n<p>Comprends vibration, fréquence et propagation. Lis les règles, puis essaie les exemples avant de passer au quiz.</p>\n<h3>🎯 Production</h3>\n<p>Un son est produit par une vibration et se propage dans un milieu matériel.</p>\n<div class=\"formula-box\">Pas de son dans le vide.</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Une corde de guitare vibre et met l’air en vibration.</p></div>\n<p>⚠️ <strong>À retenir :</strong> Le son n’est pas une lumière.</p>\n<h3>🎯 Fréquence</h3>\n<p>La fréquence en hertz indique le nombre de vibrations par seconde ; elle détermine la hauteur.</p>\n<div class=\"formula-box\">Plus la fréquence est grande, plus le son est aigu.</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Un son à 880 Hz est plus aigu qu’à 440 Hz.</p></div>\n<p>⚠️ <strong>À retenir :</strong> La hauteur est différente du volume sonore.</p>\n<h3>🎯 Vitesse et prévention</h3>\n<p>Dans l’air, le son se propage à environ 340 m/s ; les sons intenses peuvent abîmer l’audition.</p>\n<div class=\"formula-box\">d = v × t</div>\n<div class=\"example-box\"><h4>💡 Exemple corrigé</h4><p>Écho après 2 s : obstacle à ≈ 340 m (aller-retour).</p></div>\n<p>⚠️ <strong>À retenir :</strong> Pour un écho, diviser la distance parcourue par deux.</p>"
  }
},
    quizzes: {
  "etats-matiere": {
    "facile": [
      {
        "question": "Quel état possède une forme propre ?",
        "options": [
          "Liquide",
          "Gaz",
          "Solide",
          "Vapeur"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Solide. Méthode : Solide ↔ liquide ↔ gaz Vérifie les données et les unités de la question."
      },
      {
        "question": "Comment appelle-t-on le passage solide → liquide ?",
        "options": [
          "Solidification",
          "Fusion",
          "Liquéfaction",
          "Sublimation"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : Fusion. Méthode : Solide ↔ liquide ↔ gaz Vérifie les données et les unités de la question."
      },
      {
        "question": "Comment appelle-t-on le passage liquide → solide ?",
        "options": [
          "Solidification",
          "Fusion",
          "Évaporation",
          "Condensation solide"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : Solidification. Méthode : Solide ↔ liquide ↔ gaz Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel état occupe tout le volume du récipient ?",
        "options": [
          "Solide",
          "Liquide",
          "Glace",
          "Gaz"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : Gaz. Méthode : Solide ↔ liquide ↔ gaz Vérifie les données et les unités de la question."
      },
      {
        "question": "La buée sur une vitre froide provient de…",
        "options": [
          "la fusion",
          "la solidification",
          "la liquéfaction",
          "la sublimation"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : la liquéfaction. Méthode : Solide ↔ liquide ↔ gaz Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "Lors de la fusion de 50 g de glace sans perte, masse d’eau obtenue ?",
        "options": [
          "0 g",
          "100 g",
          "25 g",
          "50 g"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 50 g. Méthode : Solidification : liquide → solide Vérifie les données et les unités de la question."
      },
      {
        "question": "L’évaporation se produit…",
        "options": [
          "uniquement à 100 °C",
          "dans un solide seulement",
          "à la surface d’un liquide",
          "uniquement sous pression"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : à la surface d’un liquide. Méthode : Solidification : liquide → solide Vérifie les données et les unités de la question."
      },
      {
        "question": "L’eau pure bout vers quelle température à pression atmosphérique normale ?",
        "options": [
          "0 °C",
          "100 °C",
          "20 °C",
          "−100 °C"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 100 °C. Méthode : Solidification : liquide → solide Vérifie les données et les unités de la question."
      },
      {
        "question": "Le passage direct solide → gaz est…",
        "options": [
          "la sublimation",
          "la fusion",
          "la liquéfaction",
          "la solidification"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : la sublimation. Méthode : Solidification : liquide → solide Vérifie les données et les unités de la question."
      },
      {
        "question": "Pendant la fusion de glace pure à pression constante, la température reste environ…",
        "options": [
          "100 °C",
          "−20 °C",
          "20 °C",
          "0 °C"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 0 °C. Méthode : Solidification : liquide → solide Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "Un glaçon de 120 g fond dans une boîte fermée. Masse totale après fusion ?",
        "options": [
          "120 g",
          "240 g",
          "0 g",
          "60 g"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 120 g. Méthode : Lors d’un changement d’état, la masse totale est conservée. Vérifie les données et les unités de la question."
      },
      {
        "question": "Pourquoi la condensation apparaît-elle sur un verre froid ?",
        "options": [
          "Le verre fabrique de l’eau",
          "La glace se sublime",
          "L’air devient solide",
          "La vapeur d’eau de l’air se liquéfie"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : La vapeur d’eau de l’air se liquéfie. Méthode : Lors d’un changement d’état, la masse totale est conservée. Vérifie les données et les unités de la question."
      },
      {
        "question": "Une bouteille fermée contient de l’eau qui s’évapore. La masse totale…",
        "options": [
          "augmente toujours",
          "diminue toujours",
          "reste constante",
          "devient nulle"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : reste constante. Méthode : Lors d’un changement d’état, la masse totale est conservée. Vérifie les données et les unités de la question."
      },
      {
        "question": "La température d’ébullition d’un liquide pur dépend notamment…",
        "options": [
          "de sa couleur uniquement",
          "de la pression",
          "du volume seul",
          "de la forme du récipient seule"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : de la pression. Méthode : Lors d’un changement d’état, la masse totale est conservée. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel changement d’état libère généralement de l’énergie thermique vers l’extérieur ?",
        "options": [
          "La solidification",
          "La fusion",
          "La vaporisation",
          "La sublimation"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : La solidification. Méthode : Lors d’un changement d’état, la masse totale est conservée. Vérifie les données et les unités de la question."
      }
    ]
  },
  "masse-volume": {
    "facile": [
      {
        "question": "Quel instrument mesure une masse ?",
        "options": [
          "Voltmètre",
          "Thermomètre",
          "Balance",
          "Chronomètre"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Balance. Méthode : Unités : g, kg ; mL, L, cm³ Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle unité mesure un volume ?",
        "options": [
          "kg",
          "mL",
          "N",
          "°C"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : mL. Méthode : Unités : g, kg ; mL, L, cm³ Vérifie les données et les unités de la question."
      },
      {
        "question": "1 L vaut combien de mL ?",
        "options": [
          "1 000",
          "100",
          "10",
          "10 000"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 1 000. Méthode : Unités : g, kg ; mL, L, cm³ Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel instrument mesure le volume d’un liquide ?",
        "options": [
          "Balance",
          "Ampèremètre",
          "Dynamomètre",
          "Éprouvette graduée"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : Éprouvette graduée. Méthode : Unités : g, kg ; mL, L, cm³ Vérifie les données et les unités de la question."
      },
      {
        "question": "La masse volumique est définie par…",
        "options": [
          "volume / masse",
          "masse × volume",
          "masse / volume",
          "masse + volume"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : masse / volume. Méthode : Unités : g, kg ; mL, L, cm³ Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "100 g occupent 50 cm³. Masse volumique ?",
        "options": [
          "0,5 g/cm³",
          "150 g/cm³",
          "50 g/cm³",
          "2 g/cm³"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 2 g/cm³. Méthode : ρ = m / V Vérifie les données et les unités de la question."
      },
      {
        "question": "Un objet de 240 g a une masse volumique de 3 g/cm³. Volume ?",
        "options": [
          "720 cm³",
          "243 cm³",
          "80 cm³",
          "60 cm³"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 80 cm³. Méthode : ρ = m / V Vérifie les données et les unités de la question."
      },
      {
        "question": "0,5 L représente combien de cm³ ?",
        "options": [
          "50 cm³",
          "500 cm³",
          "5 cm³",
          "5 000 cm³"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 500 cm³. Méthode : ρ = m / V Vérifie les données et les unités de la question."
      },
      {
        "question": "Un liquide de 20 mL a une masse de 16 g. Masse volumique ?",
        "options": [
          "0,8 g/mL",
          "1,25 g/mL",
          "36 g/mL",
          "4 g/mL"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 0,8 g/mL. Méthode : ρ = m / V Vérifie les données et les unités de la question."
      },
      {
        "question": "Une substance de masse volumique 2 g/cm³ occupe 35 cm³. Masse ?",
        "options": [
          "17,5 g",
          "37 g",
          "700 g",
          "70 g"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 70 g. Méthode : ρ = m / V Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "Une masse de 1,2 kg occupe 400 cm³. Masse volumique ?",
        "options": [
          "3 g/cm³",
          "0,003 g/cm³",
          "300 g/cm³",
          "0,3 g/cm³"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 3 g/cm³. Méthode : m = ρ × V Vérifie les données et les unités de la question."
      },
      {
        "question": "On immerge un objet : l’eau passe de 40 à 65 mL. Volume de l’objet ?",
        "options": [
          "105 cm³",
          "65 cm³",
          "40 cm³",
          "25 cm³"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 25 cm³. Méthode : m = ρ × V Vérifie les données et les unités de la question."
      },
      {
        "question": "Un cube de 4 cm de côté a une masse de 128 g. Masse volumique ?",
        "options": [
          "8 g/cm³",
          "32 g/cm³",
          "2 g/cm³",
          "0,5 g/cm³"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 2 g/cm³. Méthode : m = ρ × V Vérifie les données et les unités de la question."
      },
      {
        "question": "Deux blocs de même matériau ont des volumes 20 et 60 cm³. Rapport des masses ?",
        "options": [
          "2",
          "3",
          "1/3",
          "9"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 3. Méthode : m = ρ × V Vérifie les données et les unités de la question."
      },
      {
        "question": "Un liquide de ρ=0,75 g/mL remplit 0,2 L. Masse ?",
        "options": [
          "150 g",
          "15 g",
          "1 500 g",
          "267 g"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 150 g. Méthode : m = ρ × V Vérifie les données et les unités de la question."
      }
    ]
  },
  "atomes-molecules": {
    "facile": [
      {
        "question": "Quel symbole désigne l’oxygène ?",
        "options": [
          "H",
          "C",
          "O",
          "N"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : O. Méthode : H : hydrogène ; O : oxygène ; C : carbone Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans H₂O, combien d’atomes d’hydrogène ?",
        "options": [
          "1",
          "2",
          "3",
          "0"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 2. Méthode : H : hydrogène ; O : oxygène ; C : carbone Vérifie les données et les unités de la question."
      },
      {
        "question": "CO₂ contient combien d’atomes d’oxygène ?",
        "options": [
          "2",
          "1",
          "3",
          "4"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 2. Méthode : H : hydrogène ; O : oxygène ; C : carbone Vérifie les données et les unités de la question."
      },
      {
        "question": "Une molécule est…",
        "options": [
          "un objet visible à l’œil nu",
          "toujours un seul atome",
          "un mélange de liquides",
          "un assemblage d’atomes"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : un assemblage d’atomes. Méthode : H : hydrogène ; O : oxygène ; C : carbone Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel symbole désigne le carbone ?",
        "options": [
          "CaO",
          "O",
          "C",
          "H"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : C. Méthode : H : hydrogène ; O : oxygène ; C : carbone Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "Combien d’atomes dans une molécule de CH₄ ?",
        "options": [
          "4",
          "2",
          "1",
          "5"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 5. Méthode : H₂O : 2 H et 1 O Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans 2 H₂O, combien d’atomes d’oxygène au total ?",
        "options": [
          "1",
          "4",
          "2",
          "6"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 2. Méthode : H₂O : 2 H et 1 O Vérifie les données et les unités de la question."
      },
      {
        "question": "Une molécule O₂ est constituée de…",
        "options": [
          "un atome d’oxygène",
          "deux atomes d’oxygène",
          "deux atomes d’hydrogène",
          "un atome de carbone"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : deux atomes d’oxygène. Méthode : H₂O : 2 H et 1 O Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans NH₃, combien d’atomes au total ?",
        "options": [
          "4",
          "3",
          "2",
          "6"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 4. Méthode : H₂O : 2 H et 1 O Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans 3 CO₂, combien d’atomes de carbone ?",
        "options": [
          "6",
          "9",
          "1",
          "3"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 3. Méthode : H₂O : 2 H et 1 O Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "Dans 4 H₂O, combien d’atomes d’hydrogène ?",
        "options": [
          "8",
          "4",
          "2",
          "12"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 8. Méthode : 2 H₂O : 4 H et 2 O au total Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans 2 CH₄, combien d’atomes au total ?",
        "options": [
          "8",
          "5",
          "6",
          "10"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 10. Méthode : 2 H₂O : 4 H et 2 O au total Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel ensemble contient 6 atomes d’oxygène ?",
        "options": [
          "2 H₂O",
          "1 O₂",
          "3 CO₂",
          "2 CO"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 3 CO₂. Méthode : 2 H₂O : 4 H et 2 O au total Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans 2 CO₂ + O₂, combien d’atomes d’oxygène au total ?",
        "options": [
          "6",
          "4",
          "5",
          "8"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 4. Méthode : 2 H₂O : 4 H et 2 O au total Vérifie les données et les unités de la question."
      },
      {
        "question": "Pourquoi équilibre-t-on les équations chimiques ?",
        "options": [
          "Pour conserver chaque type d’atome",
          "Pour créer des atomes",
          "Pour changer les symboles",
          "Pour rendre les molécules plus lourdes"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : Pour conserver chaque type d’atome. Méthode : 2 H₂O : 4 H et 2 O au total Vérifie les données et les unités de la question."
      }
    ]
  },
  "transformations-chimiques": {
    "facile": [
      {
        "question": "Comment appelle-t-on les substances présentes avant une réaction ?",
        "options": [
          "Produits",
          "Solvants uniquement",
          "Réactifs",
          "Déchets uniquement"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Réactifs. Méthode : réactifs → produits Vérifie les données et les unités de la question."
      },
      {
        "question": "Les substances formées par une réaction sont les…",
        "options": [
          "réactifs",
          "produits",
          "atomes disparus",
          "catalyseurs uniquement"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : produits. Méthode : réactifs → produits Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel gaz favorise la combustion d’une bougie ?",
        "options": [
          "Dioxygène",
          "Diazote",
          "Hélium",
          "Argon"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : Dioxygène. Méthode : réactifs → produits Vérifie les données et les unités de la question."
      },
      {
        "question": "Une réaction chimique conserve…",
        "options": [
          "toujours les molécules initiales",
          "toujours la couleur",
          "toujours le volume",
          "les atomes de chaque élément"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : les atomes de chaque élément. Méthode : réactifs → produits Vérifie les données et les unités de la question."
      },
      {
        "question": "Carbone + dioxygène forme principalement…",
        "options": [
          "eau",
          "hydrogène",
          "dioxyde de carbone",
          "dioxygène supplémentaire"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : dioxyde de carbone. Méthode : réactifs → produits Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "En système fermé, 10 g et 15 g de réactifs donnent combien de produits ?",
        "options": [
          "5 g",
          "150 g",
          "15 g",
          "25 g"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 25 g. Méthode : Triangle du feu : combustible, comburant, énergie d’activation Vérifie les données et les unités de la question."
      },
      {
        "question": "Lors d’une combustion complète de carbone, quel est le produit ?",
        "options": [
          "H₂O",
          "O₂",
          "CO₂",
          "H₂"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : CO₂. Méthode : Triangle du feu : combustible, comburant, énergie d’activation Vérifie les données et les unités de la question."
      },
      {
        "question": "Une bougie sous cloche s’éteint quand…",
        "options": [
          "le carbone disparaît de l’univers",
          "le dioxygène disponible devient insuffisant",
          "la masse devient nulle",
          "l’air se transforme en vide instantanément"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : le dioxygène disponible devient insuffisant. Méthode : Triangle du feu : combustible, comburant, énergie d’activation Vérifie les données et les unités de la question."
      },
      {
        "question": "La dissolution du sucre dans l’eau est généralement…",
        "options": [
          "une transformation physique",
          "une combustion",
          "une réaction nucléaire",
          "une solidification"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : une transformation physique. Méthode : Triangle du feu : combustible, comburant, énergie d’activation Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans H₂ + O₂ → H₂O, quels sont les réactifs ?",
        "options": [
          "H₂O seulement",
          "H₂O et O₂",
          "H₂ uniquement",
          "H₂ et O₂"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : H₂ et O₂. Méthode : Triangle du feu : combustible, comburant, énergie d’activation Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "Pour équilibrer H₂ + O₂ → H₂O, quels coefficients ?",
        "options": [
          "2 H₂ + O₂ → 2 H₂O",
          "H₂ + 2 O₂ → H₂O",
          "H₂ + O₂ → 2 H₂O",
          "2 H₂ + 2 O₂ → H₂O"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 2 H₂ + O₂ → 2 H₂O. Méthode : Masse des réactifs = masse des produits (système fermé) Vérifie les données et les unités de la question."
      },
      {
        "question": "12 g de carbone réagissent avec 32 g de dioxygène en système fermé. Masse de CO₂ ?",
        "options": [
          "20 g",
          "384 g",
          "32 g",
          "44 g"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 44 g. Méthode : Masse des réactifs = masse des produits (système fermé) Vérifie les données et les unités de la question."
      },
      {
        "question": "Une réaction produit un gaz qui s’échappe d’un récipient ouvert. Pourquoi la masse mesurée peut-elle baisser ?",
        "options": [
          "Les atomes sont détruits",
          "La masse cesse d’exister",
          "Le gaz quitte le récipient",
          "Le récipient devient plus dense"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Le gaz quitte le récipient. Méthode : Masse des réactifs = masse des produits (système fermé) Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans CH₄ + 2 O₂ → CO₂ + 2 H₂O, combien de molécules d’eau formées par molécule de CH₄ ?",
        "options": [
          "1",
          "2",
          "4",
          "3"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 2. Méthode : Masse des réactifs = masse des produits (système fermé) Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel indice montre le mieux qu’une transformation chimique a eu lieu ?",
        "options": [
          "L’apparition de nouvelles substances",
          "Un changement de forme seul",
          "Une simple découpe",
          "Une évaporation seule"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : L’apparition de nouvelles substances. Méthode : Masse des réactifs = masse des produits (système fermé) Vérifie les données et les unités de la question."
      }
    ]
  },
  "mouvement-vitesse": {
    "facile": [
      {
        "question": "Quelle formule donne la vitesse moyenne ?",
        "options": [
          "distance × durée",
          "durée / distance",
          "distance / durée",
          "distance + durée"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : distance / durée. Méthode : Trajectoire rectiligne, circulaire ou curviligne Vérifie les données et les unités de la question."
      },
      {
        "question": "Un trajet rectiligne suit…",
        "options": [
          "un cercle",
          "une ligne droite",
          "une courbe quelconque",
          "un zigzag obligatoire"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : une ligne droite. Méthode : Trajectoire rectiligne, circulaire ou curviligne Vérifie les données et les unités de la question."
      },
      {
        "question": "Un cycliste parcourt 20 km en 1 h. Vitesse ?",
        "options": [
          "20 km/h",
          "10 km/h",
          "40 km/h",
          "1 km/h"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 20 km/h. Méthode : Trajectoire rectiligne, circulaire ou curviligne Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle unité convient à une vitesse ?",
        "options": [
          "kg",
          "m²",
          "N",
          "m/s"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : m/s. Méthode : Trajectoire rectiligne, circulaire ou curviligne Vérifie les données et les unités de la question."
      },
      {
        "question": "Un passager assis est immobile par rapport…",
        "options": [
          "au quai",
          "à la route",
          "au train",
          "au Soleil"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : au train. Méthode : Trajectoire rectiligne, circulaire ou curviligne Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "90 km en 2 h : vitesse moyenne ?",
        "options": [
          "180 km/h",
          "92 km/h",
          "30 km/h",
          "45 km/h"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 45 km/h. Méthode : v = d / t ; d = v × t Vérifie les données et les unités de la question."
      },
      {
        "question": "À 60 km/h pendant 30 min, distance ?",
        "options": [
          "120 km",
          "60 km",
          "30 km",
          "15 km"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 30 km. Méthode : v = d / t ; d = v × t Vérifie les données et les unités de la question."
      },
      {
        "question": "72 km/h correspondent à…",
        "options": [
          "72 m/s",
          "20 m/s",
          "10 m/s",
          "36 m/s"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 20 m/s. Méthode : v = d / t ; d = v × t Vérifie les données et les unités de la question."
      },
      {
        "question": "Un mouvement est accéléré lorsque…",
        "options": [
          "la valeur de sa vitesse augmente",
          "sa vitesse est constante",
          "il est immobile",
          "sa trajectoire est droite"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : la valeur de sa vitesse augmente. Méthode : v = d / t ; d = v × t Vérifie les données et les unités de la question."
      },
      {
        "question": "Un coureur fait 400 m en 80 s. Vitesse moyenne ?",
        "options": [
          "320 m/s",
          "0,2 m/s",
          "20 m/s",
          "5 m/s"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 5 m/s. Méthode : v = d / t ; d = v × t Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "Une voiture parcourt 150 km à 75 km/h. Durée ?",
        "options": [
          "2 h",
          "1 h 30",
          "3 h",
          "4 h"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 2 h. Méthode : Vitesse uniforme : même distance pendant des durées égales Vérifie les données et les unités de la question."
      },
      {
        "question": "Un trajet comprend 60 km en 1 h puis 40 km en 1 h. Vitesse moyenne globale ?",
        "options": [
          "60 km/h",
          "40 km/h",
          "100 km/h",
          "50 km/h"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 50 km/h. Méthode : Vitesse uniforme : même distance pendant des durées égales Vérifie les données et les unités de la question."
      },
      {
        "question": "Un train roule à 108 km/h pendant 20 min. Distance ?",
        "options": [
          "54 km",
          "108 km",
          "36 km",
          "20 km"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 36 km. Méthode : Vitesse uniforme : même distance pendant des durées égales Vérifie les données et les unités de la question."
      },
      {
        "question": "Un mobile parcourt 200 m en 10 s puis 100 m en 20 s. Vitesse moyenne totale ?",
        "options": [
          "15 m/s",
          "10 m/s",
          "20 m/s",
          "5 m/s"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 10 m/s. Méthode : Vitesse uniforme : même distance pendant des durées égales Vérifie les données et les unités de la question."
      },
      {
        "question": "Pour calculer une vitesse moyenne sur un trajet avec arrêts, on divise…",
        "options": [
          "la distance totale par la durée totale",
          "la distance par le temps de déplacement seul",
          "les vitesses maximales par deux",
          "la durée par la distance"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : la distance totale par la durée totale. Méthode : Vitesse uniforme : même distance pendant des durées égales Vérifie les données et les unités de la question."
      }
    ]
  },
  "forces-interactions": {
    "facile": [
      {
        "question": "Quelle est l’unité d’une force ?",
        "options": [
          "Kilogramme",
          "Mètre",
          "Newton",
          "Joule"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Newton. Méthode : Une force a direction, sens, intensité et point d’application. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle est l’unité d’une masse ?",
        "options": [
          "Newton",
          "Kilogramme",
          "Watt",
          "Volt"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : Kilogramme. Méthode : Une force a direction, sens, intensité et point d’application. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle force attire les objets vers la Terre ?",
        "options": [
          "Poids",
          "Frottement uniquement",
          "Poussée d’Archimède uniquement",
          "Tension électrique"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : Poids. Méthode : Une force a direction, sens, intensité et point d’application. Vérifie les données et les unités de la question."
      },
      {
        "question": "Une force peut…",
        "options": [
          "toujours créer de la matière",
          "annuler la masse",
          "changer le temps",
          "modifier un mouvement"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : modifier un mouvement. Méthode : Une force a direction, sens, intensité et point d’application. Vérifie les données et les unités de la question."
      },
      {
        "question": "Une force de contact nécessite…",
        "options": [
          "une distance infinie",
          "une charge électrique",
          "un contact entre objets",
          "un rayon lumineux"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : un contact entre objets. Méthode : Une force a direction, sens, intensité et point d’application. Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "Sur Terre, poids approximatif d’une masse de 1 kg avec g≈10 N/kg ?",
        "options": [
          "1 N",
          "100 N",
          "0,1 N",
          "10 N"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 10 N. Méthode : P = m × g ; sur Terre g ≈ 9,8 N/kg Vérifie les données et les unités de la question."
      },
      {
        "question": "Un objet de 3 kg a un poids approximatif de…",
        "options": [
          "3 N",
          "300 N",
          "30 N",
          "0,3 N"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 30 N. Méthode : P = m × g ; sur Terre g ≈ 9,8 N/kg Vérifie les données et les unités de la question."
      },
      {
        "question": "La masse d’un astronaute sur la Lune…",
        "options": [
          "devient nulle",
          "reste la même",
          "est multipliée par six",
          "est égale au poids"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : reste la même. Méthode : P = m × g ; sur Terre g ≈ 9,8 N/kg Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle action est à distance ?",
        "options": [
          "Attraction gravitationnelle",
          "Poussée de la main",
          "Frottement du sol",
          "Traction d’une corde"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : Attraction gravitationnelle. Méthode : P = m × g ; sur Terre g ≈ 9,8 N/kg Vérifie les données et les unités de la question."
      },
      {
        "question": "Un livre immobile sur une table subit…",
        "options": [
          "aucune force",
          "seulement une force horizontale",
          "uniquement la lumière",
          "son poids et l’action de la table"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : son poids et l’action de la table. Méthode : P = m × g ; sur Terre g ≈ 9,8 N/kg Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "Poids sur Terre d’un objet de 2,5 kg, avec g≈10 N/kg ?",
        "options": [
          "25 N",
          "250 N",
          "2,5 N",
          "0,25 N"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 25 N. Méthode : Des forces peuvent se compenser. Vérifie les données et les unités de la question."
      },
      {
        "question": "Un objet a un poids de 60 N avec g≈10 N/kg. Masse ?",
        "options": [
          "600 kg",
          "60 kg",
          "0,6 kg",
          "6 kg"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 6 kg. Méthode : Des forces peuvent se compenser. Vérifie les données et les unités de la question."
      },
      {
        "question": "Si g≈1,6 N/kg sur la Lune, poids d’une masse de 5 kg ?",
        "options": [
          "50 N",
          "3,4 N",
          "8 N",
          "80 N"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 8 N. Méthode : Des forces peuvent se compenser. Vérifie les données et les unités de la question."
      },
      {
        "question": "Deux forces opposées de 8 N et 8 N sur la même ligne ont une résultante de…",
        "options": [
          "16 N",
          "0 N",
          "8 N",
          "64 N"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 0 N. Méthode : Des forces peuvent se compenser. Vérifie les données et les unités de la question."
      },
      {
        "question": "Un objet immobile sur un sol horizontal peut subir des forces qui…",
        "options": [
          "se compensent",
          "sont forcément nulles",
          "sont toutes verticales vers le bas",
          "augmentent sa masse"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : se compensent. Méthode : Des forces peuvent se compenser. Vérifie les données et les unités de la question."
      }
    ]
  },
  "circuits-electriques": {
    "facile": [
      {
        "question": "Pour qu’une lampe s’allume, le circuit doit être…",
        "options": [
          "ouvert",
          "coupé",
          "fermé",
          "sans générateur"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : fermé. Méthode : Interrupteur ouvert : courant interrompu. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel dipôle fournit l’énergie électrique dans un circuit simple ?",
        "options": [
          "Interrupteur",
          "Pile",
          "Fil seul",
          "Lampe"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : Pile. Méthode : Interrupteur ouvert : courant interrompu. Vérifie les données et les unités de la question."
      },
      {
        "question": "Un isolant électrique est…",
        "options": [
          "le plastique",
          "le cuivre",
          "l’aluminium",
          "le fer"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : le plastique. Méthode : Interrupteur ouvert : courant interrompu. Vérifie les données et les unités de la question."
      },
      {
        "question": "Un interrupteur ouvert…",
        "options": [
          "augmente la tension",
          "crée une pile",
          "inverse la gravité",
          "interrompt le courant"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : interrompt le courant. Méthode : Interrupteur ouvert : courant interrompu. Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans un circuit en série, il y a…",
        "options": [
          "deux branches indépendantes",
          "aucun fil",
          "une seule boucle",
          "une pile par lampe obligatoire"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : une seule boucle. Méthode : Interrupteur ouvert : courant interrompu. Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "Deux lampes en série : si l’une est retirée…",
        "options": [
          "l’autre reste forcément allumée",
          "la tension double",
          "la pile disparaît",
          "les deux s’éteignent"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : les deux s’éteignent. Méthode : Si une lampe est retirée, toutes s’éteignent. Vérifie les données et les unités de la question."
      },
      {
        "question": "En dérivation, les lampes sont placées…",
        "options": [
          "obligatoirement sur la même branche",
          "sans générateur",
          "sur des branches différentes",
          "dans un circuit ouvert"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : sur des branches différentes. Méthode : Si une lampe est retirée, toutes s’éteignent. Vérifie les données et les unités de la question."
      },
      {
        "question": "Pourquoi éviter de relier directement les bornes d’une pile par un fil ?",
        "options": [
          "Pour augmenter la luminosité",
          "Risque de court-circuit",
          "Pour mesurer la masse",
          "Pour faire un circuit en dérivation sûr"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : Risque de court-circuit. Méthode : Si une lampe est retirée, toutes s’éteignent. Vérifie les données et les unités de la question."
      },
      {
        "question": "Deux lampes en dérivation : si une branche est ouverte…",
        "options": [
          "l’autre peut rester allumée",
          "tout s’éteint toujours",
          "le courant devient négatif",
          "les lampes se transforment"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : l’autre peut rester allumée. Méthode : Si une lampe est retirée, toutes s’éteignent. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel symbole représente généralement une pile dans un schéma ?",
        "options": [
          "Un cercle avec une croix",
          "Un rectangle avec Ω",
          "Une flèche circulaire",
          "Deux traits parallèles de longueurs différentes"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : Deux traits parallèles de longueurs différentes. Méthode : Si une lampe est retirée, toutes s’éteignent. Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "Dans un circuit en série, ajouter une lampe identique tend à…",
        "options": [
          "diminuer l’éclat des lampes",
          "doubler toujours leur éclat",
          "ne rien changer à l’intensité",
          "court-circuiter la pile"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : diminuer l’éclat des lampes. Méthode : Chaque branche peut fonctionner indépendamment. Vérifie les données et les unités de la question."
      },
      {
        "question": "Deux branches en dérivation reçoivent…",
        "options": [
          "toujours la moitié de la tension",
          "une tension nulle",
          "des tensions forcément différentes",
          "la même tension aux bornes"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : la même tension aux bornes. Méthode : Chaque branche peut fonctionner indépendamment. Vérifie les données et les unités de la question."
      },
      {
        "question": "Un court-circuit du générateur peut provoquer…",
        "options": [
          "une meilleure autonomie",
          "une diminution garantie de courant",
          "un échauffement dangereux",
          "une isolation parfaite"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : un échauffement dangereux. Méthode : Chaque branche peut fonctionner indépendamment. Vérifie les données et les unités de la question."
      },
      {
        "question": "Pour commander séparément deux lampes, il faut…",
        "options": [
          "une seule boucle avec un seul interrupteur",
          "des branches avec interrupteurs indépendants",
          "retirer la pile",
          "relier les bornes de la pile"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : des branches avec interrupteurs indépendants. Méthode : Chaque branche peut fonctionner indépendamment. Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans un circuit mixte, les dipôles peuvent être…",
        "options": [
          "en série et en dérivation",
          "tous uniquement en série",
          "sans connexions",
          "uniquement des générateurs"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : en série et en dérivation. Méthode : Chaque branche peut fonctionner indépendamment. Vérifie les données et les unités de la question."
      }
    ]
  },
  "tension-intensite": {
    "facile": [
      {
        "question": "Quelle unité mesure l’intensité ?",
        "options": [
          "Volt",
          "Ohm",
          "Ampère",
          "Watt"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Ampère. Méthode : I en ampères (A) Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle unité mesure la tension ?",
        "options": [
          "Ampère",
          "Volt",
          "Newton",
          "Kilogramme"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : Volt. Méthode : I en ampères (A) Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel appareil mesure l’intensité ?",
        "options": [
          "Ampèremètre",
          "Voltmètre",
          "Balance",
          "Thermomètre"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : Ampèremètre. Méthode : I en ampères (A) Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel appareil mesure la tension ?",
        "options": [
          "Ampèremètre",
          "Dynamomètre",
          "Chronomètre",
          "Voltmètre"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : Voltmètre. Méthode : I en ampères (A) Vérifie les données et les unités de la question."
      },
      {
        "question": "Comment branche-t-on un ampèremètre ?",
        "options": [
          "En dérivation sur la pile",
          "Sans fil",
          "En série",
          "En parallèle uniquement"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : En série. Méthode : I en ampères (A) Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "500 mA correspondent à…",
        "options": [
          "5 A",
          "50 A",
          "0,05 A",
          "0,5 A"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 0,5 A. Méthode : U en volts (V) Vérifie les données et les unités de la question."
      },
      {
        "question": "Un voltmètre se branche…",
        "options": [
          "en série",
          "à la place de la pile",
          "en dérivation",
          "sans borne"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : en dérivation. Méthode : U en volts (V) Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans un circuit en série, l’intensité…",
        "options": [
          "s’additionne le long du fil",
          "est la même partout",
          "est toujours nulle",
          "double à chaque lampe"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : est la même partout. Méthode : U en volts (V) Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans un circuit en dérivation, la tension aux bornes des branches…",
        "options": [
          "est la même",
          "s’additionne toujours",
          "est nulle",
          "est forcément différente"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : est la même. Méthode : U en volts (V) Vérifie les données et les unités de la question."
      },
      {
        "question": "Au nœud, 0,2 A et 0,4 A arrivent dans deux branches. Intensité totale ?",
        "options": [
          "0,2 A",
          "0,8 A",
          "0,08 A",
          "0,6 A"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 0,6 A. Méthode : U en volts (V) Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "Une pile de 9 V alimente deux dipôles en série. Le premier a 4 V. Tension du second ?",
        "options": [
          "5 V",
          "13 V",
          "4 V",
          "9 V"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 5 V. Méthode : I_total = I₁ + I₂ (nœud) Vérifie les données et les unités de la question."
      },
      {
        "question": "Deux branches en dérivation ont des intensités 150 mA et 250 mA. Total ?",
        "options": [
          "100 mA",
          "37,5 mA",
          "250 mA",
          "400 mA"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 400 mA. Méthode : I_total = I₁ + I₂ (nœud) Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans un circuit en série, I₁=0,35 A. Combien vaut I₂ ?",
        "options": [
          "0,70 A",
          "0,175 A",
          "0,35 A",
          "0 A"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 0,35 A. Méthode : I_total = I₁ + I₂ (nœud) Vérifie les données et les unités de la question."
      },
      {
        "question": "Une pile de 6 V alimente deux lampes en dérivation. Tension de chaque lampe ?",
        "options": [
          "3 V",
          "6 V",
          "12 V",
          "0 V"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 6 V. Méthode : I_total = I₁ + I₂ (nœud) Vérifie les données et les unités de la question."
      },
      {
        "question": "Une intensité de 1,2 A se partage en 0,7 A et une autre branche. Seconde intensité ?",
        "options": [
          "0,5 A",
          "1,9 A",
          "0,7 A",
          "0,84 A"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 0,5 A. Méthode : I_total = I₁ + I₂ (nœud) Vérifie les données et les unités de la question."
      }
    ]
  },
  "loi-ohm": {
    "facile": [
      {
        "question": "Quelle est l’unité de la résistance ?",
        "options": [
          "Volt",
          "Ampère",
          "Ohm",
          "Joule"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Ohm. Méthode : R en ohms (Ω) Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle formule est la loi d’Ohm ?",
        "options": [
          "U = R / I",
          "U = R × I",
          "R = U × I",
          "I = U × R"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : U = R × I. Méthode : R en ohms (Ω) Vérifie les données et les unités de la question."
      },
      {
        "question": "R=10 Ω, I=2 A. Tension ?",
        "options": [
          "20 V",
          "5 V",
          "12 V",
          "0,2 V"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 20 V. Méthode : R en ohms (Ω) Vérifie les données et les unités de la question."
      },
      {
        "question": "U=12 V, R=6 Ω. Intensité ?",
        "options": [
          "72 A",
          "6 A",
          "0,5 A",
          "2 A"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 2 A. Méthode : R en ohms (Ω) Vérifie les données et les unités de la question."
      },
      {
        "question": "U=9 V, I=3 A. Résistance ?",
        "options": [
          "27 Ω",
          "12 Ω",
          "3 Ω",
          "0,33 Ω"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 3 Ω. Méthode : R en ohms (Ω) Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "R=20 Ω, I=0,5 A. Tension ?",
        "options": [
          "40 V",
          "20,5 V",
          "0,025 V",
          "10 V"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 10 V. Méthode : U = R × I Vérifie les données et les unités de la question."
      },
      {
        "question": "U=6 V, R=30 Ω. Intensité ?",
        "options": [
          "5 A",
          "180 A",
          "0,2 A",
          "0,5 A"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 0,2 A. Méthode : U = R × I Vérifie les données et les unités de la question."
      },
      {
        "question": "U=24 V, I=0,4 A. Résistance ?",
        "options": [
          "9,6 Ω",
          "60 Ω",
          "6 Ω",
          "0,016 Ω"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 60 Ω. Méthode : U = R × I Vérifie les données et les unités de la question."
      },
      {
        "question": "Pour un conducteur ohmique, si la tension double et R reste constante, l’intensité…",
        "options": [
          "double",
          "est divisée par deux",
          "ne change pas",
          "devient nulle"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : double. Méthode : U = R × I Vérifie les données et les unités de la question."
      },
      {
        "question": "R=100 Ω, I=50 mA. Tension ?",
        "options": [
          "5000 V",
          "2 V",
          "0,5 V",
          "5 V"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 5 V. Méthode : U = R × I Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "U=4,5 V, R=15 Ω. Intensité ?",
        "options": [
          "0,3 A",
          "3 A",
          "67,5 A",
          "0,03 A"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 0,3 A. Méthode : I = U / R ; R = U / I Vérifie les données et les unités de la question."
      },
      {
        "question": "Deux résistances de 10 Ω et 20 Ω en série : résistance équivalente ?",
        "options": [
          "10 Ω",
          "6,7 Ω",
          "200 Ω",
          "30 Ω"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 30 Ω. Méthode : I = U / R ; R = U / I Vérifie les données et les unités de la question."
      },
      {
        "question": "U=12 V, I=150 mA. Résistance ?",
        "options": [
          "1,8 Ω",
          "800 Ω",
          "80 Ω",
          "18 Ω"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 80 Ω. Méthode : I = U / R ; R = U / I Vérifie les données et les unités de la question."
      },
      {
        "question": "Si R=40 Ω et U=8 V, puis U passe à 12 V, nouvelle intensité ?",
        "options": [
          "0,2 A",
          "0,3 A",
          "0,5 A",
          "3 A"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 0,3 A. Méthode : I = U / R ; R = U / I Vérifie les données et les unités de la question."
      },
      {
        "question": "Une résistance parcourue par 0,25 A sous 5 V vaut…",
        "options": [
          "20 Ω",
          "1,25 Ω",
          "5,25 Ω",
          "0,05 Ω"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 20 Ω. Méthode : I = U / R ; R = U / I Vérifie les données et les unités de la question."
      }
    ]
  },
  "energie-conversions": {
    "facile": [
      {
        "question": "Une lampe convertit l’énergie électrique en…",
        "options": [
          "masse uniquement",
          "énergie nucléaire uniquement",
          "lumière et chaleur",
          "aucune énergie"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : lumière et chaleur. Méthode : Une conversion change la forme de l’énergie. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle unité mesure une énergie ?",
        "options": [
          "Watt",
          "Joule",
          "Newton",
          "Volt"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : Joule. Méthode : Une conversion change la forme de l’énergie. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle unité mesure une puissance ?",
        "options": [
          "Watt",
          "Joule",
          "Ampère",
          "Kilogramme"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : Watt. Méthode : Une conversion change la forme de l’énergie. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle énergie est stockée dans une pile ?",
        "options": [
          "Sonore",
          "Gravitationnelle uniquement",
          "Lumineuse",
          "Chimique"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : Chimique. Méthode : Une conversion change la forme de l’énergie. Vérifie les données et les unités de la question."
      },
      {
        "question": "Un panneau photovoltaïque transforme la lumière en…",
        "options": [
          "son",
          "carburant",
          "électricité",
          "masse"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : électricité. Méthode : Une conversion change la forme de l’énergie. Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "Une lampe de 10 W fonctionne 2 h. Énergie consommée ?",
        "options": [
          "5 Wh",
          "12 Wh",
          "200 Wh",
          "20 Wh"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 20 Wh. Méthode : E = P × t (Wh si W et h) Vérifie les données et les unités de la question."
      },
      {
        "question": "1 kWh correspond à…",
        "options": [
          "100 Wh",
          "10 Wh",
          "1 000 Wh",
          "1 Wh"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 1 000 Wh. Méthode : E = P × t (Wh si W et h) Vérifie les données et les unités de la question."
      },
      {
        "question": "Un moteur électrique transforme surtout l’électricité en…",
        "options": [
          "énergie chimique pure",
          "mouvement et chaleur",
          "lumière seule",
          "matière"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : mouvement et chaleur. Méthode : E = P × t (Wh si W et h) Vérifie les données et les unités de la question."
      },
      {
        "question": "Un appareil de 500 W fonctionne 3 h. Consommation ?",
        "options": [
          "1,5 kWh",
          "150 kWh",
          "0,5 kWh",
          "500 kWh"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 1,5 kWh. Méthode : E = P × t (Wh si W et h) Vérifie les données et les unités de la question."
      },
      {
        "question": "Rendement : 60 J utiles pour 100 J reçus ?",
        "options": [
          "40 %",
          "160 %",
          "6 %",
          "60 %"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 60 %. Méthode : E = P × t (Wh si W et h) Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "Un radiateur de 1 500 W fonctionne 2 h. Consommation ?",
        "options": [
          "3 kWh",
          "0,75 kWh",
          "300 kWh",
          "1,5 kWh"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 3 kWh. Méthode : rendement = énergie utile / énergie reçue Vérifie les données et les unités de la question."
      },
      {
        "question": "Une machine reçoit 200 J et restitue 150 J utiles. Pertes ?",
        "options": [
          "350 J",
          "150 J",
          "75 J",
          "50 J"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 50 J. Méthode : rendement = énergie utile / énergie reçue Vérifie les données et les unités de la question."
      },
      {
        "question": "Un appareil de 80 W fonctionne 45 min. Énergie ?",
        "options": [
          "80 Wh",
          "3 600 Wh",
          "60 Wh",
          "45 Wh"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 60 Wh. Méthode : rendement = énergie utile / énergie reçue Vérifie les données et les unités de la question."
      },
      {
        "question": "Une lampe de 12 W remplace une lampe de 60 W pendant 5 h. Économie ?",
        "options": [
          "48 Wh",
          "240 Wh",
          "300 Wh",
          "60 Wh"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 240 Wh. Méthode : rendement = énergie utile / énergie reçue Vérifie les données et les unités de la question."
      },
      {
        "question": "Une installation reçoit 500 J et a un rendement de 80 %. Énergie utile ?",
        "options": [
          "400 J",
          "100 J",
          "625 J",
          "80 J"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 400 J. Méthode : rendement = énergie utile / énergie reçue Vérifie les données et les unités de la question."
      }
    ]
  },
  "lumiere-optique": {
    "facile": [
      {
        "question": "Quelle est une source primaire de lumière ?",
        "options": [
          "Lune",
          "Livre",
          "Soleil",
          "Mur"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Soleil. Méthode : Le Soleil est une source primaire ; la Lune diffuse. Vérifie les données et les unités de la question."
      },
      {
        "question": "Dans un milieu homogène transparent, la lumière se propage…",
        "options": [
          "en cercle",
          "en ligne droite",
          "en zigzag",
          "uniquement vers le haut"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : en ligne droite. Méthode : Le Soleil est une source primaire ; la Lune diffuse. Vérifie les données et les unités de la question."
      },
      {
        "question": "Une ombre apparaît lorsqu’un objet…",
        "options": [
          "bloque la lumière",
          "émet du son",
          "augmente la gravité",
          "refroidit l’air"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : bloque la lumière. Méthode : Le Soleil est une source primaire ; la Lune diffuse. Vérifie les données et les unités de la question."
      },
      {
        "question": "La Lune est visible car elle…",
        "options": [
          "produit sa propre lumière visible",
          "émet uniquement du son",
          "absorbe toute lumière",
          "diffuse la lumière du Soleil"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : diffuse la lumière du Soleil. Méthode : Le Soleil est une source primaire ; la Lune diffuse. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel matériau laisse bien passer la lumière ?",
        "options": [
          "Bois opaque",
          "Métal épais",
          "Verre transparent",
          "Carton"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Verre transparent. Méthode : Le Soleil est une source primaire ; la Lune diffuse. Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "Vitesse approximative de la lumière dans le vide ?",
        "options": [
          "340 m/s",
          "3 000 km/h",
          "30 km/s",
          "300 000 km/s"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 300 000 km/s. Méthode : Vitesse dans le vide ≈ 300 000 km/s Vérifie les données et les unités de la question."
      },
      {
        "question": "La lumière met 2 s à parcourir dans le vide environ…",
        "options": [
          "150 000 km",
          "300 km",
          "600 000 km",
          "600 km"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 600 000 km. Méthode : Vitesse dans le vide ≈ 300 000 km/s Vérifie les données et les unités de la question."
      },
      {
        "question": "Un objet opaque placé entre lampe et écran produit…",
        "options": [
          "une image toujours lumineuse",
          "une ombre",
          "un son",
          "une tension électrique"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : une ombre. Méthode : Vitesse dans le vide ≈ 300 000 km/s Vérifie les données et les unités de la question."
      },
      {
        "question": "Une surface blanche diffuse généralement…",
        "options": [
          "une grande partie de la lumière reçue",
          "aucune lumière",
          "uniquement du son",
          "uniquement les infrarouges"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : une grande partie de la lumière reçue. Méthode : Vitesse dans le vide ≈ 300 000 km/s Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle situation illustre un signal lumineux ?",
        "options": [
          "Sirène sonore",
          "Vibration d’une corde",
          "Odeur de fumée",
          "Feu tricolore"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : Feu tricolore. Méthode : Vitesse dans le vide ≈ 300 000 km/s Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "À 300 000 km/s, durée pour 900 000 km ?",
        "options": [
          "3 s",
          "9 s",
          "0,3 s",
          "30 s"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 3 s. Méthode : distance = vitesse × durée Vérifie les données et les unités de la question."
      },
      {
        "question": "Pourquoi voit-on un objet non lumineux ?",
        "options": [
          "Il crée forcément sa propre lumière",
          "Il émet un son",
          "Il attire la lumière par gravité",
          "Il diffuse de la lumière vers l’œil"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : Il diffuse de la lumière vers l’œil. Méthode : distance = vitesse × durée Vérifie les données et les unités de la question."
      },
      {
        "question": "Un écran placé derrière un obstacle opaque reçoit…",
        "options": [
          "plus de lumière dans l’ombre",
          "exactement la même lumière partout",
          "moins de lumière dans la zone d’ombre",
          "uniquement des ondes sonores"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : moins de lumière dans la zone d’ombre. Méthode : distance = vitesse × durée Vérifie les données et les unités de la question."
      },
      {
        "question": "Une lumière parcourt 1 500 000 km dans le vide. Durée approximative ?",
        "options": [
          "0,5 s",
          "5 s",
          "50 s",
          "500 s"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 5 s. Méthode : distance = vitesse × durée Vérifie les données et les unités de la question."
      },
      {
        "question": "Une source ponctuelle et un obstacle opaque donnent généralement…",
        "options": [
          "une ombre nette",
          "aucune ombre",
          "une ombre sonore",
          "une zone toujours éclairée"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : une ombre nette. Méthode : distance = vitesse × durée Vérifie les données et les unités de la question."
      }
    ]
  },
  "sons-signaux": {
    "facile": [
      {
        "question": "Qu’est-ce qui produit un son ?",
        "options": [
          "Une ombre",
          "Une masse immobile",
          "Une vibration",
          "Un rayon lumineux"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Une vibration. Méthode : Pas de son dans le vide. Vérifie les données et les unités de la question."
      },
      {
        "question": "Le son peut-il se propager dans le vide ?",
        "options": [
          "Oui",
          "Non",
          "Seulement la nuit",
          "Seulement très lentement"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : Non. Méthode : Pas de son dans le vide. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quelle unité mesure la fréquence ?",
        "options": [
          "Hertz",
          "Volt",
          "Newton",
          "Kilogramme"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : Hertz. Méthode : Pas de son dans le vide. Vérifie les données et les unités de la question."
      },
      {
        "question": "Un son de fréquence élevée est généralement…",
        "options": [
          "grave",
          "silencieux",
          "plus lent",
          "aigu"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : aigu. Méthode : Pas de son dans le vide. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel milieu peut transmettre le son ?",
        "options": [
          "Vide parfait",
          "Absence de matière",
          "Air",
          "Espace vide"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : Air. Méthode : Pas de son dans le vide. Vérifie les données et les unités de la question."
      }
    ],
    "moyen": [
      {
        "question": "Vitesse approximative du son dans l’air ?",
        "options": [
          "300 000 km/s",
          "3 m/s",
          "34 000 m/s",
          "340 m/s"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 340 m/s. Méthode : Plus la fréquence est grande, plus le son est aigu. Vérifie les données et les unités de la question."
      },
      {
        "question": "Quel son est plus aigu : 200 Hz ou 800 Hz ?",
        "options": [
          "200 Hz",
          "Même hauteur",
          "800 Hz",
          "Aucun"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 800 Hz. Méthode : Plus la fréquence est grande, plus le son est aigu. Vérifie les données et les unités de la question."
      },
      {
        "question": "Un son parcourt 680 m à 340 m/s. Durée ?",
        "options": [
          "0,5 s",
          "2 s",
          "4 s",
          "20 s"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 2 s. Méthode : Plus la fréquence est grande, plus le son est aigu. Vérifie les données et les unités de la question."
      },
      {
        "question": "Un écho est causé par…",
        "options": [
          "la réflexion du son",
          "la disparition du son",
          "une réaction chimique",
          "un courant électrique"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : la réflexion du son. Méthode : Plus la fréquence est grande, plus le son est aigu. Vérifie les données et les unités de la question."
      },
      {
        "question": "Pourquoi limiter l’exposition à des sons très intenses ?",
        "options": [
          "Pour augmenter la fréquence",
          "Pour arrêter la lumière",
          "Pour refroidir l’air",
          "Pour protéger l’audition"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : Pour protéger l’audition. Méthode : Plus la fréquence est grande, plus le son est aigu. Vérifie les données et les unités de la question."
      }
    ],
    "difficile": [
      {
        "question": "Un son parcourt 1 020 m dans l’air à 340 m/s. Durée ?",
        "options": [
          "3 s",
          "30 s",
          "0,3 s",
          "6 s"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : 3 s. Méthode : d = v × t Vérifie les données et les unités de la question."
      },
      {
        "question": "Un écho revient après 1 s. Distance de l’obstacle si v=340 m/s ?",
        "options": [
          "340 m",
          "680 m",
          "34 m",
          "170 m"
        ],
        "correct": 3,
        "explanation": "Bonne réponse : 170 m. Méthode : d = v × t Vérifie les données et les unités de la question."
      },
      {
        "question": "Une corde vibre 440 fois par seconde. Fréquence ?",
        "options": [
          "440 s",
          "1/440 Hz",
          "440 Hz",
          "880 Hz"
        ],
        "correct": 2,
        "explanation": "Bonne réponse : 440 Hz. Méthode : d = v × t Vérifie les données et les unités de la question."
      },
      {
        "question": "Une vibration de fréquence 1 000 Hz dure 0,02 s. Nombre de périodes ?",
        "options": [
          "50",
          "20",
          "200",
          "2"
        ],
        "correct": 1,
        "explanation": "Bonne réponse : 20. Méthode : d = v × t Vérifie les données et les unités de la question."
      },
      {
        "question": "Deux sons ont la même fréquence mais des intensités différentes : ils ont…",
        "options": [
          "la même hauteur mais pas le même volume sonore",
          "la même intensité",
          "des vitesses différentes dans le même air",
          "des fréquences différentes"
        ],
        "correct": 0,
        "explanation": "Bonne réponse : la même hauteur mais pas le même volume sonore. Méthode : d = v × t Vérifie les données et les unités de la question."
      }
    ]
  }
},
    themes: [
        { id: "etats-matiere", short: "États", desc: "Comprends solide, liquide, gaz et transitions", icon: "i-book", colors: { c1: "#7C3AED", c2: "#9333EA", rgb: "124, 58, 237", textLight: "#6D28D9", textDark: "#C4B5FD" } },
        { id: "masse-volume", short: "Masse/vol.", desc: "Mesure et compare les propriétés des matériaux", icon: "i-book", colors: { c1: "#047857", c2: "#0D9488", rgb: "4, 120, 87", textLight: "#047857", textDark: "#6EE7B7" } },
        { id: "atomes-molecules", short: "Atomes", desc: "Découvre la matière à l’échelle microscopique", icon: "i-book", colors: { c1: "#C2410C", c2: "#E11D48", rgb: "194, 65, 12", textLight: "#C2410C", textDark: "#FDBA74" } },
        { id: "transformations-chimiques", short: "Réactions", desc: "Identifie réactifs, produits et conservation", icon: "i-book", colors: { c1: "#2563EB", c2: "#0891B2", rgb: "37, 99, 235", textLight: "#1D4ED8", textDark: "#93C5FD" } },
        { id: "mouvement-vitesse", short: "Vitesse", desc: "Décris trajectoires, durées et vitesses", icon: "i-book", colors: { c1: "#7C3AED", c2: "#9333EA", rgb: "124, 58, 237", textLight: "#6D28D9", textDark: "#C4B5FD" } },
        { id: "forces-interactions", short: "Forces", desc: "Représente les actions et distingue masse et poids", icon: "i-book", colors: { c1: "#047857", c2: "#0D9488", rgb: "4, 120, 87", textLight: "#047857", textDark: "#6EE7B7" } },
        { id: "circuits-electriques", short: "Circuits", desc: "Distingue série, dérivation et sécurité", icon: "i-book", colors: { c1: "#C2410C", c2: "#E11D48", rgb: "194, 65, 12", textLight: "#C2410C", textDark: "#FDBA74" } },
        { id: "tension-intensite", short: "U et I", desc: "Mesure les grandeurs des circuits", icon: "i-book", colors: { c1: "#2563EB", c2: "#0891B2", rgb: "37, 99, 235", textLight: "#1D4ED8", textDark: "#93C5FD" } },
        { id: "loi-ohm", short: "Ohm", desc: "Calcule tension, courant et résistance", icon: "i-book", colors: { c1: "#7C3AED", c2: "#9333EA", rgb: "124, 58, 237", textLight: "#6D28D9", textDark: "#C4B5FD" } },
        { id: "energie-conversions", short: "Énergie", desc: "Identifie sources, transferts et économies", icon: "i-book", colors: { c1: "#047857", c2: "#0D9488", rgb: "4, 120, 87", textLight: "#047857", textDark: "#6EE7B7" } },
        { id: "lumiere-optique", short: "Lumière", desc: "Étudie propagation, ombres et sources", icon: "i-book", colors: { c1: "#C2410C", c2: "#E11D48", rgb: "194, 65, 12", textLight: "#C2410C", textDark: "#FDBA74" } },
        { id: "sons-signaux", short: "Sons", desc: "Comprends vibration, fréquence et propagation", icon: "i-book", colors: { c1: "#2563EB", c2: "#0891B2", rgb: "37, 99, 235", textLight: "#1D4ED8", textDark: "#93C5FD" } }
    ]
});
