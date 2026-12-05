# TOOLING — site-novolens

## Construction du site
Candidats : HTML/CSS/JS statique / Astro / Tailwind
Scores : statique=9 Astro=6 Tailwind=6
Retenu : statique, sans build, réutilisation directe du CSS/JS de la V5
Connecteur requis : —
Dépense ou ligne rouge : aucune
Plan B : —

## Contrôles
Retenu : Playwright local (Chromium préinstallé) pour les captures 390/1440, la console et le débordement
Plan B : contrôle manuel du HTML

## Prévisualisation
Retenu : artefact privé claude.ai (publish_version), qui reste privé jusqu'au partage par Hari
Plan B : fichiers du dépôt

## Mise en ligne (accord de Hari requis)
Candidats : Cloudflare Pages (déjà utilisé pour le cockpit) / GitHub Pages / Netlify
Retenu : Cloudflare Pages, à valider au gate
Connecteur requis : compte Cloudflare de Hari (connecter le dépôt Novolens dans Pages) — statut : à faire par Hari
