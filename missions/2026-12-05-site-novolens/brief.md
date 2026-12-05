# BRIEF — Site NOVOLENS (landing page)

mission: site-novolens
date: 2026-12-05
mode: standard
verdict: lancer sous condition
verrouillé: oui (2026-12-05)
go: 2026-12-05 (Hari : « utilise la V5, améliore tous les widgets, Remotion + ffmpeg »)

## À retenir
- Livrer la landing page NOVOLENS en une seule page avec les 10 sections du copywriting fourni, mot pour mot. Ajustements typographiques seulement.
- Charte graphique : celle de l'artefact V5 (décision de Hari du 2026-12-05). Violet #4B39DD / #7656F5, jaune #FFD84D, encre #14102F, fond #FCFBFF, polices Inter + Newsreader italique + Caveat.
- Widgets : TOUS refaits en motion design haut de gamme (retour de Hari : propositions A/B/C et widgets V5 jugés « bas de gamme », entonnoir et cible à remplacer). Boucles vidéo produites avec Remotion, encodées avec ffmpeg (MP4 H.264 + WebM + poster), style « interface produit animée » adapté à NOVOLENS, dans la charte V5. Interactions légères en CSS/JS (simulateur, FAQ, offres).
- Code : site statique HTML/CSS/JS sans build, dans `site/` du dépôt Novolens, photos de la V5 reprises.
- MAESTRO fait seul : la construction, les contrôles (mobile, contraste, liens, console) et la page de prévisualisation privée.
- Accord nécessaire : la mise en ligne publique et le lien de réservation réel.
- Conditions du verdict : sections 7 (témoignages, chiffres) et 8 (fondateur) en emplacements assumés tant que Hari ne fournit pas les vraies données. Aucun témoignage ni chiffre inventé.

## Objectif
Une landing page qui convertit des dirigeants de PME/ETI en réservations de diagnostic de 20 min, en restant fidèle au ton factuel du copy.

## Définition de « fini »
- Les 10 sections sont présentes dans l'ordre du copy, texte conforme.
- Il n'y a qu'un seul CTA principal (« Réserver un diagnostic gratuit de 20 min »), répété dans le hero, après les offres, dans la section fondateur, dans le CTA final et dans un bouton collant sur mobile.
- Le rendu est correct à 390 px et 1440 px, sans débordement horizontal ni erreur console. Le contraste du texte est d'au moins 4,5:1.
- Les animations sont coupées sous `prefers-reduced-motion`.
- Les balises title, meta description, Open Graph et schema.org Organization sont en place, le HTML sémantique (un seul h1), les images ont un alt et du lazy loading.
- Le site est poussé sur la branche, avec une prévisualisation privée publiée.

## Livrables
| id | livrable | type | format et extension | langue | canal de livraison | grille d'audit |
|---|---|---|---|---|---|---|
| L00 | Widgets motion (projet Remotion + rendus) | vidéo | motion/ (code Remotion) + site/media/*.mp4/.webm/.jpg | — | dépôt | grille vidéo de quality-gates.md (boucle propre, < 1,5 Mo, lisible à 390 px) |
| L01 | Landing page NOVOLENS | page web | site/index.html + style.css + app.js + img/ + media/ (vidéos) | français | dépôt Novolens (branche) + artefact privé de prévisualisation | grille page web de quality-gates.md |

Grille ad hoc : sans objet.

## Périmètre
- Inclus : la page unique, les widgets interactifs, la version mobile, le SEO de base et une page 404.
- Exclu : le back-end du formulaire, le paiement, le blog, les pages multiples de la V5 (pourquoi-nous, tarifs, etc. sont fusionnés dans la landing) et la mise en ligne publique sans accord.

## Contraintes
- Budget : 0 €.
- Délai : dans la session.
- Ton ou voix : vouvoiement, phrases courtes. Pas de superlatifs (« leader », « révolutionnaire »), pas de caricature.
- Langue : français.
- À ne surtout pas faire : inventer des témoignages, des chiffres de résultats ou le parcours du fondateur. Ajouter un second CTA concurrent. Placer la solution avant le miroir.

## Décisions de fond
| décision | choix | pourquoi | écarté | réversible (coût) |
|---|---|---|---|---|
| Charte | V5 de l'artefact | Décision de Hari | Directions B et C | oui, faible |
| Structure | Une page, 10 sections dans l'ordre du copy | Le copy est écrit pour une landing ; ordre miroir puis solution imposé | Multipage V5 | oui, moyen |
| Widget phare du hero | Vidéo Remotion « agenda qui se remplit de RDV qualifiés + comptes-rendus » | Montre la promesse dès la première seconde | Simulateur dans le hero | oui, faible |
| Simulateur | Placé juste avant le CTA final (section 10) | Il illustre la phrase « plus de 5 h/semaine pour moins de 5 RDV » | Dans le hero | oui, faible |
| Fiche de qualification | Dans la section 3 (pilier 1) | C'est la preuve de « la qualification est écrite » | Absente | oui, faible |
| Sections 7 et 8 | Emplacements visibles, étiquetés « à venir » | Consigne explicite du copy, aucune donnée inventée | Supprimer, inventer | oui |

## Doctrine d'arbitrage
Ordre de tranchage par défaut : contrainte dure du brief, puis fiable > évident > beau, puis l'option la plus réversible.
Règles propres à cette mission : le copy de Hari prime sur toute envie de design. Ne jamais réécrire le fond.

## Stories de vérification
- Étant donné un visiteur sur mobile, quand il fait défiler la page, alors le bouton « Réserver un diagnostic » reste accessible en bas d'écran.
- Étant donné le simulateur, quand on règle 6 h/semaine, 3 RDV et 120 €/h, alors le coût affiché par RDV est de 1 032 €.
- Étant donné la section offres, quand on la lit, alors Croissance est visuellement recommandée sans masquer Pilote ni Sur-mesure.
- Étant donné la FAQ, quand on clique sur une question, alors la réponse s'ouvre (accessible au clavier).
- Étant donné `prefers-reduced-motion`, quand la page charge, alors aucune animation ne tourne en boucle.
Sans objet pour ce type de livrable : non

## Direction visuelle
Charte V5 : fond #FCFBFF, bande douce #F4F1FF, encre #14102F, primaire #4B39DD, secondaire #7656F5, accent #FFD84D, vert validation #1F9D6B, rose refus #FF8CA3. Polices Inter (texte, titres 800), Newsreader italique (mots mis en valeur), Caveat (annotations manuscrites). Rayons 14 à 22 px, ombres douces violettes. Photos `img/` de la V5.

## Actions exigeant un accord humain
Mise en ligne publique du site (Cloudflare Pages, GitHub Pages ou domaine), ouverture d'une PR, fusion sur main.

## Options d'exécution
- sous-agents en parallèle : non
- reprise automatique : non
- modèle imposé : aucun

## Hypothèses, risques et plan B
- Hypothèse retenue : sans lien de réservation fourni, le CTA mène à une section contact avec formulaire (traité en JS, sans envoi) et l'adresse contact@novolens.fr affichée. Le lien Calendly ou Cal.com sera branché dès que Hari le donne.
- Risque : hatmada.io est inaccessible depuis l'environnement (réseau bloqué). Parade : les widgets V5 servent d'inspiration, et des captures de hatmada sont bienvenues.
- Risque : l'offre Croissance est tronquée dans le copy (« Char... »). Parade : compléter sans inventer. Seules les lignes manifestes sont reprises (compte-rendu, interlocuteur, revue hebdo, déjà promis ailleurs dans le copy), à valider par Hari.

## Matériaux fournis
Copywriting complet (10 sections et annexe ton), artefact V5 https://claude.ai/artifact/Cs6Kx8U839c4v2dicNTTuq (CSS, JS, 12 photos), référence UX hatmada.io (inaccessible), propositions A/B/C https://claude.ai/artifact/Fh5GgyKRqVDtaeKK588wv8.

## Avenants
Journal des changements de périmètre après verrouillage (ajoutés par `lock-brief.sh --avenant`).
- 2026-12-05 : Widgets refaits en motion Remotion + ffmpeg à la demande de Hari (propositions jugées insuffisantes)
