# Refonte Josselin Butté

- [x] Sept marches: shared native VideoBlock extracted with identical homepage appearance; French-only Carnet section after selection cards, translations centralized. All 148 tests pass (4 new language-selection regressions); FR/EN notebook and homepage checked at 360/1280 px, section order and player dimensions verified, preview build OK. No privacy change or publication.
- [x] Sept marches media: uploaded French film connected through Lovable Assets with a poster extracted from the film; actual playback and poster HTTP 200 verified at 360/1280 px, English notebook remains without video, 148 tests pass, preview build OK. Privacy unchanged; no publication. Physical iOS/Safari and audible sound not checked.

- [x] Trouver sa place / Finding your place : six écrans (0–5), huit boucles MP3 identiques silencieuses (environ 260 Ko), moteur Web Audio synchronisé/1,5 s, spectre schématique explicitement signalé, solo/placement clavier et toucher, pratique/copie/partage, reprise et liens existants ; deux routes chargées à la demande, traductions centralisées, navigation près du Carnet (menu compact jusqu’à 1024 px), SEO et sitemap. 144 tests passent avant ajustement compact final, puis 22 tests ciblés ; navigateur FR/EN 360/768/1280 : parcours complet, huit requêtes uniquement après tap, zéro cookie initial, aucun débordement/incident ; clavier/reduced motion/copie/partage de secours/langue vérifiés ; compilation OK. Vrais sons attendus ; Safari/iOS physique, partage natif et lecteur d’écran non testés. Les écrans denses restent défilables sur petits téléphones et le bandeau de consentement existant est conservé. Aucun formulaire ni publication.

- [x] Prompt 2 livres audio : aperçu FR/EN contrôlé à 360/768/1280 px, nouveaux onglets/ancres, ordre, 1/7 repères exacts, liens, clavier/toucher, JSON-LD/métadonnées et aucun débordement ; correction Library.tsx : ne plus réinitialiser les filtres lorsque le hash d'un livre reste présent ; library-filters.test.tsx : deux tests de régression, 24 tests ciblés passent, compilation OK. Domaine public FR/EN à 360/1280 px : pages répondent mais section audio non publiée, cookies __dpl et __cf_bm observés ; aperçu neuf : zéro cookie/ressource externe. Aperçus sociaux spécifiques absents du HTML initial, hébergement/SSR hors périmètre ; lecteur d'écran et catalogues externes non testés. Aucun autre fichier applicatif ni publication.

- [x] Bibliothèque uniquement : 8 livres audio FR / 13 EN, ancres bilingues, repères Audio, ItemList et balises de partage rendues ; 22 tests passent, FR/EN à 360/768/1280 px, filtres/aller-retour et zéro ressource externe vérifiés, image de partage HTTP 200 ; aucun changement global ni publication. Fichiers : Library.tsx, audiobooks.ts (data et lib), routes.ts, LanguageContext.tsx, audiobooks.test.ts, AGENTS.md, roadmap.md. Aperçu réel LinkedIn/Facebook et lecteur d'écran non vérifiés ; balises spécifiques absentes du HTML initial, donc aperçu social non garanti sans travail de prérendu hors périmètre.

- [x] Refonte accueil FR/EN (2026-11-02) : héros deux colonnes avec photo Josselin hébergée CDN (josselin-butte-pyrenees.webp, recadrée sur le visage en mobile, photo d'abord), trois portes cliquables (contact / supervision 680 € HT · Cercle 350 € / Boussole 77 € TTC), « Comment ça commence » sur fond sauge, « Qui je suis » réduit au premier paragraphe + citation Kimmerer + quatre principes en rangée d'icônes, trois dernières notes du Carnet en cartes (icônes d'élément — les notes n'ont pas d'images), Continuo inchangé, Étapes réduit à une ligne ; sur-titres renumérotés 01–06 ; sélecteur de langue visible en toutes lettres (« English »/« Français ») sur ordinateur et mobile. Bande de voix déplacée après la section Carnet (les portes doivent suivre directement le héros) ; OfferSection et l'image paysage retirées de l'accueil. Débordement anglais préexistant à 375 px corrigé (boutons du héros autorisés à passer à la ligne). Fichiers : Index.tsx, HeroSection.tsx, Header.tsx, AboutSection.tsx, WaitlistSection (textes), DoorsSection/HowItStartsSection/HomeNotebookSection (nouveaux), LanguageContext.tsx, home-redesign.test.tsx (7 tests). 111 tests passent, compilation OK, navigateur FR/EN à 375/1280 px vérifié. Rien publié.

- [x] Prompt 3 : douze contrôles navigateur (quatre pages × 360/768/1280 px), sélecteur dans les deux sens, 24 recherches musicales/langue, 10 liens livres/langue, tous les filtres au clavier et au toucher, notes liées réellement ouvertes, métadonnées rendues/JSON-LD/sitemap et six contrôles des cartes Carnet. Aucun défaut confirmé, aucune correction de page ; 25 tests passent, compilation OK. Premier chargement sans choix : zéro cookie et zéro ressource externe ; après refus : seul regenb_consent. Consentement/Pixel existants conservés, donc pas de promesse d’absence de suivi après accord publicitaire. Destinations des catalogues tiers, validateur SEO externe et lecteur d’écran non testés ; seuls ce suivi et des scripts temporaires de contrôle ont changé. Rien publié.

- [x] Écoutes/Bibliothèque FR/EN : deux données typées identiques aux JSON fournis, deux pages et présentation locale, liens/configuration/JSON-LD centralisés, quatre routes et cartes d’accès, filtres et sitemap (32 URLs). Consentement global conservé après clarification ; aucun style global, note, formulaire ou menu modifié. 38 tests passent ; navigateur 1280/390px : quatre pages, filtres, ancres, sélecteur de langue et accès depuis Carnet vérifiés, aucun débordement ni incident, aucune ressource externe avant choix. Compilation OK. Liens des services externes non visités et lecteur d’écran non testé ; rien publié.

- [x] Bande compacte uniquement avant Footer sur Services et Carnet FR/EN, départ Follett/Margulis et cycle 9 secondes. VoicesBand.tsx : variante réutilisant le même minuteur et les mêmes pauses, sans points ni sources ; Services.tsx/Carnet.tsx : une insertion chacun ; index.css : styles limités à la variante ; voices-band.test.tsx : quatre tests ajoutés (départs, 9 secondes, pause/reprise, mouvement réduit) ; AGENTS.md/mémoire : règles. 18 tests passent (14 bande + 4 routes), compilation OK. Navigateur sur quatre routes à 1280/375px : emplacement unique avant footer, départ, hors écran, rotation, pause/reprise, douze citations sans débordement ni changement de hauteur ; mouvement réduit sur quatre routes ; accueil conserve ses points, aucune variante compacte sur Boussole. Aucun incident navigateur. 64px ordinateur ; 96px et retour à la ligne sur mobile pour préserver la lecture des citations intégrales avec le nom. Lecteur d'écran et audit exhaustif non vérifiés ; aucun formulaire envoyé ; rien publié.

- [x] Accueil : bande bilingue de douze voix après HeroSection ; fichiers : Index.tsx (insertion), VoicesBand.tsx (rotation/pauses/dialogue/balayage), voices.ts (textes exacts), index.css (styles isolés), voices-band.test.tsx (10 tests), AGENTS.md et mémoire (règles). Tests 10/10 ; navigateur FR/EN 1280/375px : douze voix, rotation, pause/reprise, hauteur stable, sources et Échap ; mouvement réduit et sélection manuelle vérifiés ; aucun nouvel incident. 180px ordinateur / 208px mobile pour préserver les longues citations. Points mobiles de 20×44px avec espacement, compromis pour douze choix. Débordement anglais préexistant dans HeroSection et son bouton Boussole, laissé intact conformément à la consigne ; validation intégrale accessibilité, lecteur d'écran et liens sources externes non effectuée. Rien publié.

- [x] SV-01 Facilitation illustration only (FR/EN, preview, not published).
- [x] SV-03 Programme design illustration only (FR/EN, preview, not published).
- [x] SV-04 Mediation illustration only (FR/EN, preview, not published).
- [x] SV-02 Supervision illustration only (FR/EN, preview, not published); no supervision-specific contact button (owner's choice — the shared contact button serves it).
- [x] Le Cercle: no dedicated page or link — email is enough for now (owner's decision 2026-10-19).
- [ ] Supervision caption wrapping at very large text (awaiting owner approval for a styles-only fix).
- [x] Enhance existing REGEN loop only: FR/EN native selection and pause, 22-second decoration, 12 passing focused/route tests, browser checks at 375/1280px for keyboard, stable panels and anchor navigation; no publishing. True no-JavaScript rendering excluded by approved scope.

- [x] WB-05 only: bilingual REGEN block after coaching description and one homepage link; direct/internal anchors verified FR/EN at 390/1280px, five visible movements, no overflow/runtime errors, four route tests passed; not published.

- [x] Add optional language-specific notebook audio, player, list badge, Article media and upload instructions (14 tests passed; browser playback verified using temporary MP3 interception, real storage blocked)
- [ ] Create public carnet-audio bucket (blocked by workspace public_buckets_blocked policy; owner/admin must allow public buckets)

- [x] Add standard contact Lead once after confirmed visible success; 47 tests passed, real CRM test returned 200 and browser Lead transmission returned 200 for Pixel 2072978403507203
- [x] Verify published contact Lead transmission: 2026-10-17 isolated Meta bot-blocking of HeadlessChrome; same published site with normal Chrome user-agent sends PageView and one Lead to /tr (200), Pixel 2072978403507203, after confirmed Message envoyé !, without form data or refresh duplicate. No app code changed; Events Manager receipt remains unverified (no connected Meta account).

- [x] Add official Continuo Substack form behind external-content consent, without Lead as chosen; 36 tests passed and real iframe/withdrawal checked without submitting a subscription
- [ ] Publish consent-gated Continuo form and verify the live deployment on continuation

- [x] Add advertising-consent-gated Meta PageView and disclosures; 33 tests and browser acceptance/refusal/withdrawal checks passed
- [x] Verify published Meta Pixel deployment: www.regenb.fr passed exact ID/PageView, before-choice/refusal blocking, advertising-only acceptance, withdrawal/reload and English settings checks

- [x] Split legal pages FR/EN, update footer/sitemap and verify redirects and French-precedence notice (28 tests passed, eight pages verified)
- [ ] Legal notice: confirm course storage provider, address and server region (awaiting user information; supplied bracketed placeholder retained)

- [x] Consent: bilingual first-visit banner, equal choices, purpose settings and permanent footer access
- [x] Consent: first-party six-month versioned choice, gated loaders and withdrawal cleanup/reload (no optional providers currently installed)
- [x] Consent: bilingual cookies information, 21 passing automated checks and private-window test plan; preview flow verified, publication/hosted retest still required

- [x] Privacy: prevent optional tracking before consent and remove unnecessary storage
- [x] Privacy: verify external embeds and fresh-visitor network behaviour (production policy tested against published HTML; publish required)

- [x] Intégrer le logo fourni et la nouvelle identité visuelle
- [x] Réécrire tous les contenus FR/EN à la première personne
- [x] Recomposer la page d’accueil en revue vivante
- [x] Harmoniser les pages Partenaires et Contact
- [x] Mettre à jour les métadonnées et le favicon
- [x] Vérifier ordinateur, mobile, FR/EN et interactions
- [x] Retirer les services, partenaires, retraites et anciennes dates
- [x] Réorganiser l’accueil : boussole, présentation, proposition, lettre et liste d’attente
- [x] Créer la page /boussole (formation Nature Values Compass, une colonne, bouton d’achat)
- [x] Créer la page /legal avec trois ancres (mentions légales, confidentialité, CGV)
- [x] Ajouter SIREN, NAF, TVA et siège social (8 route de Barat, 31160 Arbas) aux mentions légales
- [x] Lien d’achat de la boussole pointant vers https://valuescourse.regenb.com/
- [x] Hébergeur ajouté aux mentions légales (Lovable, domaine chez GoDaddy)
- [x] Métadonnées par page + JSON-LD
- [x] sitemap.xml (généré au build) + robots.txt

- [x] Add English notes dry-toilets and robustness
- [ ] Boussole : icônes d'éléments sur les cartes de modules (en attente : éléments par pas)
- [ ] Séparateurs ondulés animés (WavySeparator) (en attente : remplacer les traits droits ?)
- [x] Accueil : quatre icônes sous le sous-titre
- [x] Boussole : sept photos et deux enregistrements d'introduction hébergés, liens publics permanents vérifiés (photos 200 image/jpeg, MP3 200 audio/mpeg sur www.regenb.fr) ; photo « feu » convertie PNG 1,9 Mo -> JPEG 135 Ko, original retiré
- [ ] Boussole : refonte de la page avec ces visuels et ces audios (en attente : accord de démarrage). Portrait = Josselin Butté, à nommer dans la description alternative ; formulation FR/EN de l'intro rapprochée : phrase commune ajoutée en preview (compass.why.text3), « Beaucoup l'ont suivie » ne subsiste que dans l'audio français
- [x] Boussole page: 7 photos (hero, 4 elements, portrait, closing) + FR/EN intro audio players placed; CSP img-src/media-src widened to www.regenb.fr/regenb.fr (root cause of missing pictures after publish: regenb.lovable.app now redirects to the primary domain, which the policy did not allow); 70 tests passed, FR/EN desktop+mobile verified; not published.
- [x] Redirection permanente de /en/notebook/le-feu-et-la-conversation vers /en/notebook/fire-and-conversation : comportement déjà en place dans CarnetEntry (remplacement d'URL côté client), vérifié en preview et verrouillé par un test ; aucune autre modification.
- [x] Accueil, section « Qui je suis » : photo de randonnée ajoutée (src/assets/josselin-butte-randonnee.webp.asset.json, 62 Ko WebP), deux colonnes sur ordinateur (photo ~45 % à gauche, texte à droite), photo au-dessus du texte sur mobile ; coins carrés, sans bordure ni ombre, object-position 30 % centre, chargement différé et width/height ; alts FR/EN (image.randonnee) ; rien d'autre modifié, non publié.
- [x] Accueil, section Carnet : si une note contient une image Markdown, sa première image s'affiche en haut de la carte (3:2, cover, chargement différé, width/height) et remplace l'icône d'élément ; sinon l'icône reste (aucune note n'a d'image aujourd'hui, aperçu inchangé). Helper firstNoteImage dans src/lib/carnet.ts ; 4 nouveaux tests (src/test/home-notebook-image.test.tsx), 11 tests passent, FR/EN vérifiés au navigateur sans erreur ; non publié.

## 2026-11-02 — Sentier des portes (accueil) — fait
- [x] Remplacer les trois cartes statiques par un sentier interactif (tablist, 3 stations éléments, point ocre voyageur 0,9 s, panneau fondu 0,4 s, autoplay 6 s arrêté au premier geste, pause hors écran, reduced-motion respecté)
- [x] Textes, prix, liens et ligne Carnet inchangés ; 6 clés de traduction ajoutées (stations + sur-titres panneau)
- [x] Vérifié FR/EN à 375/1280 px : autoplay, clavier, mobile, reduced motion ; 116 tests passent

## 2026-11-02 — Trois sections d'accueil animées — fait
- [x] Comment ça commence : ruisseau sauge + vagues crème, trois pierres de gué (montée en cascade 0,6 s / 0,7 s), ligne ocre sautillante, bouton « M'écrire » devenant plein ; ruisseau vertical sur mobile
- [x] Qui je suis : zoom photo 1,06→1 (2,5 s), quatre tuiles principes en tablist (survol/tap/clavier, description bordée ocre)
- [x] Carnet : cartes avec image ou teinte d'élément + badge, survol -3 px / bordure forêt / image ×1,08, ligne « Lire · X min », entrée en cascade 0,15 s, défilement horizontal snap sur mobile
- [x] Reduced motion : tout instantané ; vérifié FR/EN à 375 et 1280 px

## 2026-11-11 — Page Le Cercle
- [x] Page FR/EN /le-cercle et /en/the-circle, liens depuis Supervision, Accompagnement et accueil, sitemap, tests ; non publié
