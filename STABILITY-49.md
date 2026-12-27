# Family Show 4.9 — stability candidate

This is a candidate, not confirmation of a new production deployment.

## Implemented
- Room code typed manually no longer inherits the hash key of an unrelated QR invitation.
- A saved room is only offered after looking up its registry entry and verifying a live, encrypted challenge/response from its TV. Closed rooms are discarded; explicit host close and refresh release the registry, with best-effort pagehide cleanup.
- QR enlarged to 256 px with a clear quiet zone and manual-code fallback. Dependencies served locally, including QR, NaCl, Supabase SDK and PeerJS, with license files.
- 27 verified Commons photos (see photo-manifest.js), same-origin JPG files, source/author/license credits on reveal. No question is included unless its image is present in the manifest. One unverified candidate (Stonehenge) is omitted rather than showing a blank image. fetch-photos49.py resumes only missing entries and stops at rate limits.
- 26 repetitive club-city questions replaced by 32 varied football questions; 74 football questions total. The user specifically rejected "FC Lorient in which city?". 
- TV layout responsive grid, safe margins, optional French-only / Polish-only / bilingual TV labels.
- Original presenter styles (TV, cinema, cartoon, trailer, warm), selectable available browser TTS, no actor-voice clones. Emoji sequences stripped from spoken text, not from onscreen nicknames.

## QA recorded 2026-12-27
- node validate49.cjs: PASS for question bank uniqueness, rotation, route 40, prices, organizer player answer.
- node test-relay49.cjs: PASS live public Supabase Realtime broadcast on a unique synthetic topic, actual encrypted NaCl envelopes and real join/state/answer/reconnect code, isolated in-memory test registry (no real rooms/credentials manipulated).
- FS49_LOAD=18 node test-relay49.cjs: PASS, 20 independent guest contexts joined within 3511 ms; question received by all in 245 ms in this run; score, identity, live probe, stale room rejection and closing passed.
- Inspected contact sheet of all 27 images manually. Build and JS syntax checks passed.
- Limitations: no physical smartphone/TV/hardware QR scan, no production organizer JWT end-to-end test. Browser preview passed real rendering at 1280×720 and 1920×1080 with all 4 answer buttons within viewport, no overflow for photo or longest new football question, and photo loaded in both. Before release, test a real organizer-authenticated room with manual code/QR if possible while retaining access control. Do not query or change user passwords or auth user data. Do not expose private musical assets.
- Earlier alternative HTTP mailbox migration was not applied; do not assume it exists. Realtime transport passed synthetic load QA; only change backend if justified by further failures.

- Additional automated quality check: qa-question-leaks.cjs (French and Polish exact answer text in QCM prompts). Replaced Omar Sy self-answer, Vianney full-name prompt, and Polish title leaks for Mérida and Kevin. PASS, no exact answer-in-question remaining in regular QCM. Football source checks include https://www.fff.fr/473-palmares-de-la-coupe-de-france.html, https://ligue1.com/fr/articles/l1_article_289-, https://www.uefa.com/uefachampionsleague/news/0275-1541637ad1db-88aeeefefefd-1000--all-time-european-cup-honours-board/.

- Final compatibility: AbortController rather than AbortSignal.timeout, load-event image fallback for older browsers, service-worker precaches verified photos; emoji-only player names read as "Un joueur". Registry public permission checks verified guest lookup, no anonymous host creation or private room-table listing.

## 4.9 R2 (2026-12-27)
- Fixed the duel gate: individual matches never draw duel rounds, and the standalone duel mode is hidden when individual is selected. Switching from team duel to individual resets the selection to Grand show. A duel only draws two online players from different valid teams; if fewer than two teams remain online, the round becomes a normal QCM. Demo is individual.
- Regression tests: 100 mixed solo questions and explicit duel request never produce duel, mixed and dedicated team modes produce duels, 60 pairings always from distinct teams (6 players, 3 teams), fallback QCM when only one team online. All prior quiz/rotation and organizer-player assertions pass.
- Asset revision/cache v492, visible label 4.9 · R2.

## 4.9 R3 (2026-12-27)
- Organizers have an explicit sign-up control using the existing email/password provider; the room registry continues to require the server-side allowlist, and the private music catalogue and storage policies remain owner-only. Authentication is independent from catalogue availability.
- QR canvas uses integral module pixels and a five-module quiet zone; preserves the complete HTTPS join URL and pinned TV key. Optional large-screen QR dialog with manual code fallback. The dialog is outside the lobby DOM so incoming joins do not replace it.
- QR verification: test-qr49.cjs rendered nine full URLs at three sizes; libzbar decoded all nine original images and all nine reduced/blurred variants. Actual smartphone cameras still need confirmation. Existing question and solo/team regressions passed.
- Supabase email signup is enabled and confirmation required; successful email delivery for a new non-owner account was not tested. No SMTP settings/policies weakened. Asset revision v493.

## 4.9 R4 (2026-12-27)
- Custom show: 14 selectable themes, multiple selections, optional duels only when playing in teams, song library only if available, quantity/time selection. Question distribution round-robin across chosen fresh pools, with oldest previously played used only after fresh questions are exhausted. Selection is remembered on the host device; no outside theme or duplicate inside the deck.
- Updated theme cards (counts, selected state), progress line, four color-coded answer cards, clearer photo frame and TV board. No changes to room transport, ownership, or QR algorithm.
- Automated regression: 24 questions with football/photo/stars give 8 each; two consecutive games have no repeated or outside questions; one photo theme caps at verified 27; empty selection produces none; team duels opt-in and solo never duel. Browser preview: 1363x936, all four answer cells visible and no scroll overflow, actual mystery photo loaded. All 27 production JPG files fetched and decoded successfully before R4; same assets retained.

## 4.9 R5 (2026-12-27) — retours Arthur et Charline
- Vrai/Faux : même mélange Fisher-Yates que les QCM, effectué une seule fois par question côté organisateur, correction recalculée, ordre partagé et stable pendant la manche. Les doubles appuis sont ignorés par le serveur de jeu.
- Difficulté au choix avant le lancement : variée (défaut), facile, intermédiaire, expert. Classement éditorial des questions existantes (277 étiquettes explicites supplémentaires), écart relatif des prix, filtre avant rotation et sélection personnalisée. Les modes blind test, mélodies et code de la route restent au format standard ; escape game non modifié. Niveau indépendant des règles de points. Quantité réduite si la réserve du niveau est insuffisante ; les thèmes et leurs compteurs se mettent à jour.
- QA : validate49.cjs validé, dont 1 480 tirages V/F, correction FR/PL, même disposition sur les deux appareils simulés, double réponse ignorée ; les 3 niveaux contiennent des questions pour 12 thèmes, rotation, absence de duels en individuel, et série route de 40. Browser QA avec salle de test isolée : choix Expert, compteurs de thèmes réels et récapitulatif OK. Pas de test matériel en multi-téléphones sur R5.

## R6 — Partie intelligente

Profil facultatif et éphémère : tranche d’âge, niveau déclaré, trois thèmes favoris au maximum. Équipes équilibrées proposées, choix manuel conservé. Recommandations de thèmes et difficulté ajustables ; affinage après une partie lorsque les résultats sont suffisants. Profils chiffrés en transit vers l’organisateur, non ajoutés aux résultats ni au stockage local ; effacement lors de la fermeture.

## 5.0 — Habillage audiovisuel

Trois ambiances (Classique, Grand spectacle, Élégance), mode fixe, choix de jingle. Trois fonds MP4 abstraits originaux et un jingle instrumental original généré pour Family Show, moins de 600 Ko au total. Les vidéos ne sont préchargées que par l'organisateur et jamais attendues par la logique du jeu ; repli CSS si média indisponible, économie de données ou mouvements réduits. Générique et équipes sur les 5 secondes existantes, transitions sur les 3 secondes existantes, célébration de finale et effets de correction sans changement de barème ni de chronomètre. L'aperçu des ambiances est accessible depuis l'accueil.
