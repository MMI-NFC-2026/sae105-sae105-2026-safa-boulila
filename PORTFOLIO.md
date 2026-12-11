# Point d’étape — SAÉ 105

## Positionnement sur les apprentissages critiques

## AC14.01 — Exploiter de manière autonome un environnement de développement efficace et productif.
 J’estime avoir atteint le niveau « fait seul ». Mon historique de commits montre les différentes étapes de mon travail : la création des pages et des ressources (`ca70e39`), l’ajout du carrousel et les corrections (`404826e`), puis les dernières modifications (`cccc872`).

## AC14.02 — Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace.
 Je me situe au niveau « fait avec aide ». J’ai réalisé des pages avec une structure sémantique et une mise en page adaptée aux écrans, avec de l’aide pour ajuster le CSS. Par exemple, la page d’accueil contient une navigation, un élément `<main>`, des sections et des articles (`index.html`, lignes 31 à 61), tandis que la feuille de style adapte le carrousel aux petits écrans (`css/style.css`, lignes 489 à 510 et 2139 à 2146). Mes notes mentionnent aussi du balisage à nettoyer (`NOTES.md`, lignes 9, 12 et 26 à 27).

## AC14.03 — Générer des pages Web ou vues à partir de données structurées incluant des interactions simples.
Je me situe au niveau « pas abordé ». Les cartes des rencontres sont écrites directement dans le HTML (`index.html`, lignes 61 à 83) et ne sont pas générées à partir de données structurées. Le carrousel propose une interaction simple (`js/carousel.js`, lignes 21 à 30), mais cela ne suffit pas à démontrer la génération de pages à partir de données.

## AC14.04 — Mettre en ligne une application Web en utilisant une solution d’hébergement standard.
Je me situe au niveau « pas abordé », car la mise en ligne reste à confirmer. L’adresse de mon site est inscrite dans le README (`README.md`, ligne 15) et a été ajoutée dans le commit `888c499`, mais je n’ai pas conservé de preuve du déploiement effectif. Lors de la préparation de ce bilan, l’adresse n’a pas pu être vérifiée par DNS ; une capture du site en ligne ou une trace du déploiement me permettrait de confirmer cet apprentissage.


## Trace significative — le carrousel des rencontres

**Contexte (2 lignes)**  
Le 10 décembre 2026, j’ai ajouté et corrigé le carrousel des rencontres sur la page d’accueil (`index.html`, section « Les prochaines rencontres » ; commit `404826e`).  
Le défi était de rendre les événements parcourables sur téléphone sans perdre une présentation claire ni l’accès au contenu.

**Pourquoi et comment (5 lignes)**  
J’ai choisi un défilement horizontal natif avec CSS et alignement des cartes, utilisable au toucher (`css/style.css`).  
Sur petit écran, les cartes prennent presque toute la largeur pour rester lisibles (`css/style.css`, lignes 2139 à 2146).  
J’ai ajouté des boutons précédent/suivant en JavaScript, qui déplacent le carrousel d’une carte (`js/carousel.js`, lignes 10 à 29).  
Les commandes restent masquées tant que le script ne les a pas initialisées, afin de ne pas afficher des boutons inactifs (`index.html`, ligne 52 ; `js/carousel.js`, lignes 9 à 30).  
À refaire, je testerais systématiquement le parcours au clavier et sur plusieurs tailles d’écran, puis je vérifierais le balisage des pages.

**Composante essentielle illustrée :** AC14.02 — produire des pages Web statiques et fluides avec une structure sémantique et une présentation adaptée aux écrans.