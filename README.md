# Learn English 🇬🇧

Application web d'apprentissage de l'anglais, du niveau A1 au C1, sans framework ni dépendance : HTML, CSS et JavaScript vanilla.

## Fonctionnalités

- **Flashcards avec révision espacée** — système à 5 boîtes (style Leitner) : les cartes oubliées reviennent vite, les cartes maîtrisées s'espacent jusqu'à 16 jours.
- **Quiz** — QCM, phrases à trous et exercices d'appariement, tirés au hasard selon ton niveau.
- **Grammaire** — leçons expliquées en français avec exemples traduits et exercices corrigés (present simple, prétérit, present perfect, passif, discours indirect, inversions emphatiques…).
- **Écoute** — compréhension orale via la synthèse vocale du navigateur (Web Speech API), vitesse normale ou lente.
- **Prononciation** — lis une phrase à voix haute et l'app mesure ta précision grâce à la reconnaissance vocale.
- **Progression** — XP, série de jours consécutifs, statistiques par module, sauvegardées dans le navigateur (localStorage).

## Lancer l'app

Aucun build nécessaire. Ouvre simplement `index.html` dans un navigateur, ou sers le dossier :

```bash
python3 -m http.server 8080
# puis ouvre http://localhost:8080
```

> La synthèse vocale et la reconnaissance vocale nécessitent un navigateur récent (Chrome, Edge, Safari) et, pour le micro, l'autorisation du navigateur.

## Structure

```
index.html            Page unique (SPA)
css/style.css         Styles (thème sombre, responsive)
js/app.js             Navigation, tableau de bord, progression
js/storage.js         État persistant (XP, série, SRS)
js/speech.js          Synthèse et reconnaissance vocale
js/flashcards.js      Module flashcards + révision espacée
js/quiz.js            Module quiz
js/grammar.js         Module grammaire
js/listening.js       Modules écoute et prononciation
js/data/content.js    Contenu pédagogique par niveau CECRL
```

## Ajouter du contenu

Tout le contenu pédagogique vit dans `js/data/content.js` : vocabulaire (`vocabulary`), leçons et exercices (`grammar`), questions (`quiz`), phrases d'écoute (`listening`). Il suffit d'ajouter des entrées avec le champ `level` correspondant (A1–C1).
 