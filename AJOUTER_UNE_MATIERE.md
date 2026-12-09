# Ajouter une matière (un nouvel onglet)

L'application est organisée en **matières** : chaque matière est un onglet dans la barre du bas
(aujourd'hui : **Maths** et **Physique-Chimie**, cette dernière en construction). Ajouter « Français », « Histoire », etc. ne demande ni de toucher au
design, ni à la logique de l'application.

## Les fichiers

| Fichier | Rôle | À modifier pour une nouvelle matière ? |
|---|---|---|
| `index.html` | Page de l'application | **1 ligne** à ajouter (voir ci-dessous) |
| `script.js`, `styles.css` | Fonctionnement et design | Non |
| `subjects.js` | Registre des matières | Non |
| `matiere-maths.js` + `data.js` + `data-maths-complement.js` | Onglet Maths : cours et quiz | Non |
| `matiere-physique-chimie.js` | Onglet Physique-Chimie (12 thèmes actifs) | Non (déjà rempli) |
| `matiere-xxx.js` | **Une matière** (cours, quiz, couleurs, icône) | **À créer** |
| `_modele-matiere.js` | Modèle prêt à copier | Non (on le copie) |

## Étapes

1. **Copie** `_modele-matiere.js` et renomme la copie (ex. `matiere-francais.js`).
2. **Remplis-la** : nom de l'onglet, thèmes, cours, questions, couleurs. Le modèle explique chaque champ.
   (Tu peux me demander de la rédiger : « crée la matière Français avec les thèmes … »).
3. Dans `index.html`, ajoute **une ligne** juste sous celle de `matiere-maths.js` :
   ```html
   <script src="matiere-maths.js"></script>
   <script src="matiere-physique-chimie.js"></script>
   <script src="matiere-francais.js"></script>
   ```
4. Mets les fichiers en ligne (GitHub). L'onglet apparaît tout seul, avec ses thèmes, ses couleurs,
   ses quiz et son suivi dans l'historique.

## Matière « en construction »

Pour réserver un onglet avant d'avoir le contenu, déclare la matière avec `underConstruction: true`
(thèmes, cours et quiz peuvent rester vides). Son accueil affiche alors **« Under construction »** à la place
des thèmes. C'est le cas de **Physique-Chimie** (`matiere-physique-chimie.js`).
Pour la publier : supprime la ligne `underConstruction: true` et ajoute les thèmes, comme pour Maths.
Une matière en construction n'apparaît pas dans les filtres de l'historique.

Le champ facultatif `tabLabel` donne un libellé **court** à l'onglet (ex. « Phys-Chimie ») tandis que `label`
garde le nom complet.

## Règles à respecter

- Les identifiants (`id`) : minuscules, chiffres et tirets (`conjugaison`, `guerre-1914`).
- Un identifiant de thème doit être **unique dans toute l'application** (deux matières ne peuvent pas
  avoir chacune un thème `fractions`). En cas de doublon, le thème en trop est ignoré et un
  avertissement apparaît dans la console du navigateur.
- Un thème peut n'avoir **qu'un cours** ou **que des quiz** : le bouton manquant est masqué.
  De même, un niveau sans question n'est pas proposé.
- Chaque question : 4 options, `correct` = position de la bonne réponse (0, 1, 2 ou 3).
- La barre du bas accueille confortablement **5 onglets** sur iPhone (au-delà, elle défile). Avec 4-5 onglets, utilise `tabLabel` pour les noms longs.

## Ce qui est géré automatiquement

- **Onglet** : icône, nom, couleur ; l'application se souvient du dernier onglet ouvert.
- **Historique** : chaque résultat enregistre sa matière. Dès qu'il y a 2 matières, l'historique propose
  un filtre par matière, puis par thème, et affiche le nom de la matière dans la liste.
- **Anciens résultats** (faits avant les onglets) : rattachés automatiquement à **Maths**.
- **Matière retirée** : ses anciens résultats restent consultables avec leurs corrections.

## Ce qui n'a pas changé

Les cours et les quiz de Maths (`data.js`), l'historique sur 1 an, le mode clair/sombre et l'appel du
logo (`icons/icon.png`) sont inchangés. Quand tu ouvres un thème, l'écran Cours / Quiz, les niveaux,
les résultats et l'historique s'affichent exactement comme avant.


## Contenus 4ème (version enrichie)
- Maths : 16 thèmes, dont les 4 thèmes historiques inchangés, 240 questions.
- Physique-Chimie : 12 thèmes, 180 questions.
- Chaque thème : un cours, 5 questions pour chacun des 3 niveaux.
- `data-maths-complement.js` doit être publié avec `index.html` et les autres fichiers JS.
- Historique : sauvegarde par matière et thème, conservation locale pendant un an dans le même navigateur.

## Technologie (nouvel onglet)
- 12 thèmes, 12 cours et 180 questions sur trois niveaux.
- Ajouter `matiere-technologie.js` avec les autres fichiers lors du déploiement.
- L’historique des quiz est partagé et filtrable par matière.
