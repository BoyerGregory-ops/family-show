# FAMILY SHOW 4.8 — candidat de livraison (19 décembre 2026)

Base : branche main, sauvegarde backup/pre-birthday-2026-12-18 identique à main au début du travail.
Aucun changement Supabase, aucune dépense et aucun changement de production volontaire.

## Modifications
- Protocole v48, jeton privé de reconnexion, rejet d'une identité usurpée, réessai des réponses non acquittées ; les appareils doivent tous ouvrir la même version.
- Équipes réparties automatiquement, moyenne des scores, archive du dernier classement dans le navigateur hôte (pas de reprise intégrale après perte de l'écran hôte).
- Réutilisation des quiz, bibliothèque musicale privée et habillage v4.7. 18 questions supplémentaires FR/PL. Avatars emoji déterministes (pas de caricature à partir de photo).
- Six aventures Escape Game : casse fictif, Mission 112, laboratoire, manoir, Noël, voyage temporel. Coopération ou compétition, variantes aléatoires de 4/6/8 étapes, codes, objets, cartes privées, sons originaux, indices et chronomètre 15–60 minutes. Chaque univers dispose d'un scénario et d'une couleur propres ; moteur commun.
- Manifeste PWA, service worker avec activation différée, icône. Ne pas supprimer la version précédente et ne pas actualiser pendant une partie.

## Vérification réalisée
Exécuter `node test-mission-node.cjs` à la racine (aucune dépendance).
Le test charge les scripts réels avec DOM, PeerJS et horloge simulés ; il couvre 25 inscriptions, unicité, identité, reconnexion avec score, moyenne par équipe, rejet des réponses périmées et doublons, résultat automatique, progression, quiz, vrai/faux, photo, musique, duel, estimation, prix et 18 parties Escape (276 étapes).
Le résultat numérique est dans mission-test-results.json. La durée mesure le processeur du simulateur, **pas** la latence réseau.
Syntaxe de tous les scripts JS validée via Node.

## Bloquants avant déploiement
- Le lanceur Chromium est installé mais son binaire est absent de l'environnement. Aucun test visuel dans un navigateur complet n'a donc été effectué.
- Tester PeerJS en conditions réelles à 25 téléphones, chronos et reconnexion réseau ; tests d'installation PWA Android/iOS, audio/vidéo, sécurité Supabase et vérification de Netlify encore nécessaires.
- Pas de sauvegarde intégrale Supabase effectuée ; aucune écriture Supabase. Interface FR/PL existante, traduction intégrale EN à terminer. Les nouveaux univers sont des décors stylisés, non des scènes photographiques ; les indices et inventaires sont actuellement principalement en français.
- Aucun déploiement en production ne doit être considéré comme validé sans essai réel.
