# Site NOVOLENS réel + formulaire dans le héros

Reconstruit à partir du snapshot .mht de https://novolens.pages.dev/ ; seul ajout : le formulaire du héros.

- `index.html` : page d'origine, URLs absolues rendues relatives, bloc `.hero-side` (formulaire + vidéo) dans le héros.
- `novolens.css` : CSS d'origine + section « Formulaire d'inscription dans le héros » en fin de fichier.
- `style.css` : inchangé.
- `hero-form.js` : validation + envoi (renseigner `ENDPOINT`).
- `preview-reveal.js` : aperçu seulement, à supprimer si votre script d'origine existe.

Non inclus dans le snapshot : dossier `media/` (vidéos/posters) et le JS d'origine du site (burger, simulateur de coût, « tout ouvrir » FAQ).
