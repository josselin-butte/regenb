import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { langFromPath, localizePath, SITE_ORIGIN } from '@/lib/routes';

type Language = 'fr' | 'en';

interface Translations {
  [key: string]: {
    fr: string;
    en: string;
  };
}

const translations: Translations = {
  'nav.place': { fr: 'Trouver sa place', en: 'Finding your place' },
  'place.title': { fr: 'Trouver sa place', en: 'Finding your place' },
  'place.description': { fr: 'Un parcours d’écoute pour explorer la place de chaque voix dans une équipe, inspiré des niches acoustiques, et repartir avec une pratique concrète.', en: 'A listening journey to explore the place of each voice in a team, inspired by acoustic niches, and leave with one concrete practice.' },
  'place.step.0': { fr: 'Bienvenue', en: 'Welcome' },
  'place.step.1': { fr: 'Quand tout le monde est au même endroit', en: 'When everyone is in the same place' },
  'place.step.2': { fr: 'Rencontrer chaque voix', en: 'Meet each voice' },
  'place.step.3': { fr: 'Aider chaque voix à trouver sa place', en: 'Help each voice find its place' },
  'place.step.4': { fr: 'Et vous, où êtes-vous ?', en: 'And you, where are you?' },
  'place.step.5': { fr: 'Aller plus loin', en: 'Go further' },
  'place.welcome': { fr: "Dans une forêt en bonne santé, chaque espèce chante dans sa propre bande de fréquences. C'est ce qui lui permet d'être entendue. Et si c'était pareil dans une équipe ? Mettez un casque si vous pouvez, et écoutez.", en: 'In a healthy forest, each species sings in its own frequency band. That is how it gets heard. What if teams worked the same way? Put on headphones if you can, and listen.' },
  'place.start': { fr: 'Commencer l’écoute', en: 'Start listening' },
  'place.crowded': { fr: "Tout le monde parle en même temps, au même endroit. Personne n'a tort. Et pourtant, on n'entend plus personne.", en: 'Everyone is speaking at once, in the same place. Nobody is wrong. And yet, nobody can be heard.' },
  'place.familiar': { fr: 'Cela vous rappelle quelque chose ?', en: 'Does this sound familiar?' },
  'place.meet': { fr: 'Prenez un moment avec chacune des quatre voix.', en: 'Spend a moment with each of the four voices.' },
  'place.ground': { fr: 'Le socle', en: 'The ground' },
  'place.pulse': { fr: 'Le pouls', en: 'The pulse' },
  'place.voice': { fr: 'La voix', en: 'The voice' },
  'place.spark': { fr: 'L’étincelle', en: 'The spark' },
  'place.ground.meaning': { fr: 'La stabilité, la structure. Ce sur quoi les autres peuvent compter.', en: 'Stability, structure. What others can count on.' },
  'place.pulse.meaning': { fr: 'L’action, le rythme. Ce qui met les choses en mouvement.', en: 'Action, timing. What gets things moving.' },
  'place.voice.meaning': { fr: 'La direction, le sens. Là où nous allons.', en: 'Direction, meaning. Where we are heading.' },
  'place.spark.meaning': { fr: 'Les idées, la curiosité. Ce qui ouvre du nouveau.', en: 'Ideas, curiosity. What opens something new.' },
  'place.placePrompt': { fr: 'Choisissez une voix, puis une bande, ou faites-la glisser.', en: 'Choose a voice, then a band, or drag it into place.' },
  'place.band.0': { fr: 'Grave', en: 'Low' },
  'place.band.1': { fr: 'Médium grave', en: 'Low-mid' },
  'place.band.2': { fr: 'Médium aigu', en: 'High-mid' },
  'place.band.3': { fr: 'Aigu', en: 'High' },
  'place.hint': { fr: 'Écoutez… cette voix semble encore à l’étroit.', en: 'Listen… this voice still seems cramped.' },
  'place.selectHint': { fr: 'Choisissez d’abord une voix.', en: 'Choose a voice first.' },
  'place.placed': { fr: 'Cette voix a trouvé sa place.', en: 'This voice has found its place.' },
  'place.complete': { fr: "Rien n'a été retiré. Chaque voix a simplement trouvé sa place. C'est souvent tout ce dont une équipe a besoin.", en: 'Nothing was taken away. Each voice simply found its place. Often, that is all a team needs.' },
  'place.question': { fr: 'Dans votre équipe, quelle voix portez-vous le plus souvent ?', en: 'In your team, which voice do you carry most often?' },
  'place.unknown': { fr: 'Je ne sais pas encore', en: "I don't know yet" },
  'place.practice.0': { fr: 'Cette semaine, dites à votre équipe une chose sur laquelle elle peut compter de votre part.', en: 'This week, tell your team one thing they can count on you for.' },
  'place.practice.1': { fr: 'Avant votre prochaine réunion, proposez une prochaine étape concrète, avec une date.', en: 'Before your next meeting, suggest one concrete next step, with a date.' },
  'place.practice.2': { fr: 'Dites en une phrase où vous pensez que l’équipe va, puis demandez : qu’entendez-vous, vous ?', en: 'Say in one sentence where you think the team is heading, then ask: what do you hear?' },
  'place.practice.3': { fr: 'Proposez une idée, puis laissez trente secondes de silence pour que d’autres s’en emparent.', en: 'Offer one idea, then leave thirty seconds of silence so others can build on it.' },
  'place.practice.4': { fr: 'Demandez à deux collègues : à quel moment ai-je le plus l’air d’être moi-même dans cette équipe ?', en: 'Ask two colleagues: when do I sound most like myself in this team?' },
  'place.practice': { fr: 'Une petite pratique', en: 'One small practice' },
  'place.copy': { fr: 'Copier la pratique', en: 'Copy this practice' },
  'place.share': { fr: 'Partager avec mon équipe', en: 'Share with my team' },
  'place.copied': { fr: 'Copié.', en: 'Copied.' },
  'place.copyFailed': { fr: 'La copie n’est pas disponible ici. Vous pouvez sélectionner le texte de la pratique.', en: 'Copying is unavailable here. You can select the practice text.' },
  'place.further': { fr: "Quand les rôles se brouillent, une équipe a parfois besoin d'une oreille extérieure. C'est ce que je fais : écouter, clarifier avec vous, et vous aider à faire de la place à chaque voix.", en: 'When roles blur, a team sometimes needs an outside ear. That is what I do: listen, clarify with you, and help you make room for every voice.' },
  'place.workshops': { fr: 'Ateliers d’équipe', en: 'Team workshops' },
  'place.supervision': { fr: 'Supervision', en: 'Supervision' },
  'place.contact': { fr: 'M’écrire', en: 'Contact me' },
  'place.restart': { fr: 'Recommencer l’écoute', en: 'Listen again' },
  'place.note': { fr: 'Inspiré de la notion de niche acoustique du bioacousticien Bernie Krause.', en: "Inspired by bioacoustician Bernie Krause's idea of the acoustic niche." },
  'place.placeholder': { fr: 'Les sons sont provisoirement silencieux. Le dessin représente les bandes de façon schématique.', en: 'The sounds are temporarily silent. The drawing represents the bands schematically.' },
  'place.schematic': { fr: 'Bandes schématiques · graves en bas, aigus en haut', en: 'Schematic bands · low at the bottom, high at the top' },
  'place.spectrum': { fr: 'Spectre des quatre voix', en: 'Spectrum of the four voices' },
  'place.back': { fr: 'Retour', en: 'Back' },
  'place.next': { fr: 'Suivant', en: 'Next' },
  'place.play': { fr: 'Reprendre l’écoute', en: 'Resume listening' },
  'place.pause': { fr: 'Mettre en pause', en: 'Pause listening' },
  'place.volume': { fr: 'Volume', en: 'Volume' },
  'place.soundOff': { fr: 'Sans son', en: 'Sound off' },
  'place.loading': { fr: 'Les sons se préparent…', en: 'Preparing the sounds…' },
  'place.audioError': { fr: 'Les sons ne sont pas disponibles. Vous pouvez continuer sans son.', en: 'The sounds are unavailable. You can continue without sound.' },
  // Navigation
  'nav.home': { fr: 'Accueil', en: 'Home' },
  'nav.about': { fr: 'Qui je suis', en: 'About me' },
  'nav.offer': { fr: 'Accompagnement', en: 'Services' },
  'nav.etapes': { fr: 'Les étapes', en: 'Journeys' },
  'nav.letter': { fr: 'La lettre', en: 'The letter' },
  'nav.compass': { fr: 'Ma boussole', en: 'My compass' },
  'nav.contact': { fr: 'Contact', en: 'Contact' },
  
  // Hero
  'hero.eyebrow': { fr: 'Josselin Butté · RegenB France', en: 'Josselin Butté · RegenB France' },
  'hero.title': { fr: 'L’ère du vivant', en: 'The age of living systems' },
  'hero.s1.a': { fr: 'Bonjour, je suis Josselin. J’accompagne ', en: 'Hello, I’m Josselin. I work with ' },
  'hero.s1.lead': { fr: 'celles et ceux qui dirigent', en: 'people who lead' },
  'hero.s1.b': { fr: ', ', en: ', ' },
  'hero.s1.support': { fr: 'celles et ceux qui accompagnent', en: 'people who support others' },
  'hero.s1.c': { fr: ', et ', en: ', and ' },
  'hero.s1.redefine': { fr: 'les personnes qui ont besoin de redéfinir ce qui compte vraiment pour se remettre en mouvement', en: 'anyone who needs to redefine what truly matters to get moving again' },
  'hero.s1.d': { fr: ' Depuis la vallée d’Arbas, dans les Pyrénées, ailleurs et à distance.', en: ' From the Arbas Valley in the Pyrenees, elsewhere and online, in English and French.' },
  'element.earth': { fr: 'Terre', en: 'Earth' },
  'element.water': { fr: 'Eau', en: 'Water' },
  'element.air': { fr: 'Air', en: 'Air' },
  'element.fire': { fr: 'Feu', en: 'Fire' },
  'hero.ctaPrimary': { fr: 'Parlons de votre situation', en: 'Let’s discuss your situation' },
  'hero.cta': { fr: 'Trouver mon cap avec la Boussole', en: 'Find my bearings with the Values Compass' },
  'image.dehors': { fr: 'Josselin Butté marche sur un sentier de montagne', en: 'Josselin Butté walking a mountain path' },
  'image.portrait': { fr: 'Portrait de Josselin Butté', en: 'Portrait of Josselin Butté' },
  'image.groupe': { fr: 'Josselin Butté avec un groupe en atelier', en: 'Josselin Butté with a group in a workshop' },
  'image.paysage': { fr: 'Crêtes des Pyrénées dans la brume du matin', en: 'Pyrenees ridges in the morning mist' },
  'image.marche': { fr: 'Trois randonneurs, sac au dos, sur un sentier de montagne', en: 'Three hikers with backpacks on a mountain path' },
  'listen.kicker': { fr: 'Écouter · 04', en: 'Listening · 04' },
  'listen.title': { fr: 'Écouter, c’est là où le soin commence', en: 'Listening is where care begins' },
  'listen.text': { fr: 'Musicien formé au conservatoire et ingénieur du son, j’ai appris très tôt qu’avant de jouer juste, il faut écouter. C’est vrai aussi pour les personnes, les équipes et les lieux. Chaque rencontre commence donc par un temps d’écoute : du lieu, des autres et de soi.', en: 'As a conservatoire-trained musician and sound engineer, I learnt early on that before you can play in tune, you have to listen. The same is true of people, teams and places. So every gathering begins with a moment of listening: to the place, to others and to yourself.' },
  'listen.capacities': { fr: 'L’écoute à travers les cinq capacités', en: 'Listening through the five capacities' },
  'listen.earth': { fr: 'Terre', en: 'Earth' },
  'listen.earth.verb': { fr: 'le lieu', en: 'the place' },
  'listen.water': { fr: 'Eau', en: 'Water' },
  'listen.water.verb': { fr: 'chaque voix', en: 'every voice' },
  'listen.fire': { fr: 'Feu', en: 'Fire' },
  'listen.fire.verb': { fr: 'avant de décider', en: 'before deciding' },
  'listen.air': { fr: 'Air', en: 'Air' },
  'listen.air.verb': { fr: 'plusieurs voix', en: 'many voices' },
  'listen.space': { fr: 'Espace', en: 'Space' },
  'listen.space.verb': { fr: 'dans la durée', en: 'over time' },
  'listen.audioFallback': { fr: 'Votre navigateur ne lit pas ce son.', en: 'Your browser cannot play this sound.' },
  'listen.cta': { fr: 'Lire la note du Carnet', en: 'Read the Notebook note' },
  'image.ecoute': { fr: 'Un moment d’écoute dans la nature', en: 'A moment of listening in nature' },
  'image.oulanbat': { fr: 'Les yourtes d’Oulan Bât, en vallée d’Arbas, vues à travers les feuilles d’automne', en: 'The Oulan Bât yurts in the Arbas valley, seen through autumn leaves' },
  'image.josselin': { fr: 'Josselin Butté en montagne, dans les Pyrénées', en: 'Josselin Butté in the mountains, in the Pyrenees' },
  'image.randonnee': { fr: 'Josselin Butté en randonnée en montagne, sac au dos', en: 'Josselin Butté hiking in the mountains, backpack on' },

  // Home video
  'video.eyebrow': { fr: 'En une minute', en: 'In one minute' },
  'video.title': { fr: 'Une pratique vivante, plusieurs portes', en: 'One living practice, many doors in' },
  'video.text': { fr: 'Un matin de première neige, face aux sommets : plusieurs chemins mènent au même endroit. Voici ce que RegenB propose, et une question pour vous.', en: 'A first-snow morning, facing the summits: several paths lead to the same place. Here is what RegenB offers, and one question for you.' },
  'video.label': { fr: 'Vidéo : Josselin Butté présente RegenB, une pratique vivante et plusieurs portes', en: 'Video: Josselin Butté introduces RegenB, one living practice and many doors in' },
  'video.caption': { fr: 'Sous-titrée · 1 min 10', en: 'Subtitled · 1 min' },

  // Three doors
  'doors.kicker': { fr: 'Par où commencer · 01', en: 'Where to start · 01' },
  'doors.title': { fr: 'Par où voulez-vous commencer ?', en: 'Where would you like to start?' },
  'doors.1.title': { fr: 'Je porte une équipe ou une organisation', en: 'I lead a team or an organisation' },
  'doors.1.text': { fr: 'Une décision qui traîne, une coopération à trouver ou retrouver, un changement à rendre bien plus concret.', en: 'A decision that keeps dragging on, cooperation to find or rebuild, a change to make far more concrete.' },
  'doors.1.cta': { fr: 'Parlons-en 30 minutes, gratuitement', en: 'Let’s talk for 30 minutes, free' },
  'doors.2.title': { fr: 'J’accompagne les autres', en: 'I support others' },
  'doors.2.text': { fr: 'Coach, consultant, formateur, manager : un espace pour relire votre pratique sans tout porter seul.', en: 'Coach, consultant, trainer, manager: a space to reflect on your practice without carrying it all alone.' },
  'doors.2.line': { fr: 'Supervision 680 € HT · Le Cercle 350 € HT', en: 'Supervision €680 excl. VAT · Le Cercle €350 excl. VAT' },
  'doors.2.cta': { fr: 'Découvrir la supervision', en: 'Discover supervision' },
  'doors.3.title': { fr: 'J’ai besoin de mieux prendre soin de moi', en: 'I need to take better care of myself' },
  'doors.3.text': { fr: 'La Boussole des valeurs : six modules, à votre rythme, ma voix pour chaque leçon.', en: 'The Values Compass: six modules, at your own pace, my voice in every lesson.' },
  'doors.3.line': { fr: '77 € TTC', en: '€77 incl. VAT' },
  'doors.3.cta': { fr: 'Découvrir la Boussole', en: 'Discover the Compass' },
  'doors.curious': { fr: 'Simplement curieux ? Le Carnet est ouvert : une question, et ce que le vivant en dit.', en: 'Just curious? The Notebook is open: a question, and what the living world has to say about it.' },
  'doors.curious.link': { fr: 'Lire le Carnet', en: 'Read the Notebook' },
  'doors.station.1': { fr: 'Je dirige', en: 'I lead' },
  'doors.station.2': { fr: 'J’accompagne', en: 'I support others' },
  'doors.station.3': { fr: 'Je prends soin de moi', en: 'I care for myself' },
  'doors.panel.1.eyebrow': { fr: 'Terre · Équipes et organisations', en: 'Earth · Teams & organisations' },
  'doors.panel.2.eyebrow': { fr: 'Eau · Celles et ceux qui accompagnent', en: 'Water · Those who support others' },
  'doors.panel.3.eyebrow': { fr: 'Air · Pour soi', en: 'Air · For yourself' },

  // How it starts
  'how.kicker': { fr: 'Comment ça commence · 02', en: 'How it starts · 02' },
  'how.title': { fr: 'Comment ça commence', en: 'How it starts' },
  'how.1': { fr: 'Vous m’écrivez.', en: 'You write to me.' },
  'how.2': { fr: 'On regarde ensemble votre situation.', en: 'We look at your situation together.' },
  'how.3': { fr: 'Je vous propose un premier pas, ou je vous oriente vers quelqu’un de mieux placé.', en: 'I suggest a first step, or point you to someone better placed.' },
  'how.cta': { fr: 'M’écrire', en: 'Write to me' },

  // Home notebook
  'homeNotes.kicker': { fr: 'Le Carnet · 05', en: 'The Notebook · 05' },
  'homeNotes.title': { fr: 'Le Carnet', en: 'The Notebook' },
  'homeNotes.cta': { fr: 'Tout le Carnet', en: 'The whole Notebook' },
  'homeNotes.read': { fr: 'Lire', en: 'Read' },
  
  // About
  'about.kicker': { fr: 'Qui je suis · 03', en: 'Who I am · 03' },
  'about.p1': { fr: 'Je m’appelle Josselin Butté. Avec RegenB France, je pars d’une conviction\u00A0: les réponses aux défis du leadership d’aujourd’hui ne viennent pas d’une seule personne. Elles émergent quand un groupe apprend à s’écouter, à décider ensemble et à renouer avec le vivant.', en: 'I’m Josselin Butté. Through RegenB France, I start from one conviction: the answers to today’s leadership challenges don’t come from one person. They emerge when a group learns to listen, to decide together and to reconnect with the living world.' },
  'about.p2': { fr: 'Je ne viens pas avec des réponses toutes faites. J’apporte un cadre, des questions et une attention à la manière dont le groupe travaille. Vous apportez votre expérience, vos tensions et ce qui cherche à émerger. Ce que nous construisons ensemble vous appartient.', en: 'I don’t arrive with ready-made answers. I bring a frame, questions and attention to how the group works. You bring your experience, your tensions and what is seeking to emerge. What we build together belongs to you.' },
  'about.p3': { fr: 'Je travaille rarement seul\u00A0: je conçois mes accompagnements avec des partenaires, des lieux d’accueil et des praticiens d’autres métiers. Mon approche relie les sagesses anciennes, les sciences du vivant et les pratiques d’accompagnement. Elle s’enrichit de chaque groupe que je rencontre.', en: 'I rarely work alone: I design my work with partners, host venues and practitioners from other fields. My approach connects ancestral wisdom, the life sciences and the practice of accompaniment, and it grows with every group I meet.' },
  'about.guide.kicker': { fr: 'Ce qui guide ma pratique', en: 'What guides my practice' },
  'about.guide.1.title': { fr: 'Co-créer plutôt que prescrire', en: 'Co-create rather than prescribe' },
  'about.guide.1.text': { fr: 'Les solutions naissent du groupe, pas de l’expert.', en: 'Solutions come from the group, not the expert.' },
  'about.guide.2.title': { fr: 'Rendre les décisions claires', en: 'Make decisions clear' },
  'about.guide.2.text': { fr: 'Dire qui contribue, qui tranche et comment, avant d’en débattre.', en: 'Say who contributes, who decides and how, before the debate.' },
  'about.guide.3.title': { fr: 'Traiter l’organisation comme un vivant', en: 'Treat the organisation as a living system' },
  'about.guide.3.text': { fr: 'Prendre soin des liens autant que des résultats.', en: 'Care for relationships as much as for results.' },
  'about.guide.4.title': { fr: 'Apprendre en faisant', en: 'Learn by doing' },
  'about.guide.4.text': { fr: 'Essayer, observer, ajuster ensemble.', en: 'Try, observe, adjust together.' },

  // Offer
  'offer.kicker': { fr: 'Ce que je propose · 02', en: 'What I offer · 02' },
  'offer.title': { fr: 'Quelle situation vous amène ?', en: 'What brings you here?' },
  'offer.c1.title': { fr: 'Vous portez une équipe ou une organisation', en: 'You lead a team or organisation' },
  'offer.c1.text': { fr: 'Des décisions à prendre, une coopération à retrouver, un changement à rendre concret.', en: 'Decisions to make, cooperation to rebuild, change to put into practice.' },
  'offer.c1.line': { fr: 'Facilitation, conception de programmes, coaching et médiation.', en: 'Facilitation, programme design, coaching and mediation.' },
  'offer.c1.cta': { fr: 'Explorer les accompagnements', en: 'Explore ways of working together' },
  'offer.c2.title': { fr: 'Vous accompagnez les autres', en: 'You support others in their work' },
  'offer.c2.text': { fr: 'Un espace pour relire votre pratique, travailler les situations difficiles et rester disponible sans tout porter.', en: 'Space to reflect on your practice, work through difficult situations and stay available without carrying everything alone.' },
  'offer.c2.line': { fr: 'Supervision individuelle et Le Cercle.', en: 'Individual supervision and Le Cercle.' },
  'offer.c2.cta': { fr: 'Explorer la supervision', en: 'Explore supervision' },
  'offer.regen': { fr: 'Découvrir la Boucle REGEN', en: 'Discover the REGEN Loop' },
  'offer.s1.title': { fr: 'Facilitation', en: 'Facilitation' },
  'offer.s1.who': { fr: 'équipes de direction, comités, collectifs qui doivent décider ensemble.', en: 'leadership teams, committees and groups that need to decide together.' },
  'offer.s2.title': { fr: 'Conception de programmes', en: 'Programme design' },
  'offer.s2.who': { fr: 'directions RH, responsables formation, organisations qui lancent un parcours.', en: 'HR and learning leaders, and organisations launching a programme.' },
  'offer.s3.title': { fr: 'Coaching', en: 'Coaching' },
  'offer.s3.who': { fr: 'dirigeants et managers dans une transition de rôle, une prise de poste ou une décision difficile.', en: 'leaders and managers in a role transition, a new position or a difficult decision.' },
  'offer.s4.title': { fr: 'Supervision', en: 'Supervision' },
  'offer.s4.who': { fr: 'facilitateurs, coachs, formateurs et accompagnants.', en: 'facilitators, coaches, trainers and practitioners.' },
  'offer.s5.title': { fr: 'Médiation', en: 'Mediation' },
  'offer.s5.who': { fr: 'équipes, binômes ou associés pris dans une tension qui dure.', en: 'teams, pairs or business partners caught in a lasting tension.' },
  'offer.seeAll': { fr: 'Voir l’accompagnement', en: 'See all services' },

  // Letter
  'letter.kicker': { fr: 'La lettre · 06', en: 'The letter · 06' },
  'letter.title': { fr: 'Continuo, ma lettre', en: 'Continuo, my letter' },
  'letter.text': { fr: 'Continuo, ma lettre, un mardi sur deux. Ce que je vois sur le terrain, ce qui m’a fait changer d’avis. Gratuite, et on peut me répondre.', en: "Continuo, my letter, every other Tuesday. What I see in the field, what's changed my mind. Free, and you can reply." },
  'letter.cta': { fr: 'Lire Continuo', en: 'Read Continuo' },

  // Waitlist
  'waitlist.kicker': { fr: 'Les étapes · 07', en: 'Journeys · 07' },
  'waitlist.title': { fr: 'Les étapes', en: 'Journeys' },
  'waitlist.text': { fr: 'Quelques jours dehors, en petit groupe. Premier séjour au printemps 2027.', en: 'A few days outdoors, in a small group. First one in spring 2027.' },
  'waitlist.cta': { fr: 'En savoir plus', en: 'Learn more' },
  
  // Footer
  'tagline': { fr: 'Accompagner au rythme du vivant', en: 'Guiding at the pace of the living world' },
  'home.title': { fr: 'Josselin Butté · RegenB France — Accompagner au rythme du vivant', en: 'Josselin Butté · RegenB France — Guiding at the pace of the living world' },
  'footer.rights': { fr: 'Tous droits réservés', en: 'All rights reserved' },
  'footer.privacy': { fr: 'Confidentialité', en: 'Privacy' },
  'footer.terms': { fr: 'Mentions légales', en: 'Terms' },


  // Contact Page
  'contact.title': { fr: 'Parlons de votre transition', en: 'Let’s talk about your transition' },
  'contact.subtitle': { fr: 'Je serai heureux d’échanger avec vous sur votre parcours et ce qui cherche à émerger.', en: 'I would be glad to discuss your journey and what is seeking to emerge.' },
  
  'contact.info.title': { fr: 'Échangeons', en: 'Let’s connect' },
  'contact.info.description': { fr: 'Une question sur mes accompagnements ? Vous pouvez m’écrire directement ou utiliser le formulaire.', en: 'A question about my work? You can email me directly or use the form.' },
  'contact.info.email': { fr: 'E-mail', en: 'Email' },
  'contact.info.location': { fr: 'Localisation', en: 'Location' },
  
  'contact.form.title': { fr: 'Écrivez-moi', en: 'Write to me' },
  'contact.form.name': { fr: 'Nom complet', en: 'Full Name' },
  'contact.form.name.placeholder': { fr: 'Votre nom', en: 'Your name' },
  'contact.form.email': { fr: 'Adresse e-mail', en: 'Email Address' },
  'contact.form.email.placeholder': { fr: 'votre@email.com', en: 'your@email.com' },
  'contact.form.subject': { fr: 'Sujet', en: 'Subject' },
  'contact.form.subject.placeholder': { fr: 'De quoi souhaitez-vous parler ?', en: 'What would you like to discuss?' },
  'contact.form.message': { fr: 'Message', en: 'Message' },
  'contact.form.message.placeholder': { fr: 'Décrivez votre demande...', en: 'Describe your request...' },
  'contact.form.submit': { fr: 'Envoyer le message', en: 'Send Message' },
  'contact.form.sending': { fr: 'Envoi en cours...', en: 'Sending...' },
  
  'contact.success.title': { fr: 'Message envoyé !', en: 'Message Sent!' },
  'contact.success.description': { fr: 'Merci pour votre message. Je vous répondrai dans les plus brefs délais.', en: 'Thank you for your message. I will get back to you as soon as possible.' },
  'contact.success.button': { fr: 'Envoyer un autre message', en: 'Send another message' },
  
  'contact.toast.title': { fr: 'Succès', en: 'Success' },
  'contact.toast.description': { fr: 'Votre message a été envoyé avec succès.', en: 'Your message has been sent successfully.' },

  // Compass Page (/boussole)
  'compass.kicker': { fr: 'Formation en ligne', en: 'Online course' },
  'compass.title': { fr: 'La Boussole des valeurs', en: 'The Values Compass' },
  'compass.lead1': { fr: 'J’ai créé La Boussole des valeurs comme un parcours en ligne pour revenir à l’essentiel : vos valeurs profondes, mises à l’épreuve du vivant.', en: 'I created The Values Compass as an online journey to return to what matters: your core values, tested against the living world.' },
  'compass.lead2': { fr: 'À votre rythme, vous explorez ce qui vous anime, ce qui vous freine, et ce qui demande à émerger dans votre manière d’accompagner.', en: 'At your own pace, you explore what moves you, what holds you back, and what is asking to emerge in how you accompany others.' },
  'compass.buy': { fr: 'Choisir mon prix', en: 'Choose your price' },
  'compass.why.kicker': { fr: 'Pourquoi cette boussole', en: 'Why this compass' },
  'compass.why.title': { fr: 'Retrouver son nord', en: 'Finding true north' },
  'compass.why.text1': { fr: 'Quand l’ancienne histoire ne tient plus, on cherche des réponses à l’extérieur. Cette boussole invite à l’inverse : revenir à ce qui vous anime déjà, et l’écouter sérieusement.', en: 'When the old story no longer holds, we tend to look for answers outside. This compass invites the opposite: returning to what already moves you, and listening to it seriously.' },
  'compass.why.text2': { fr: 'La nature y joue le rôle de miroir : elle ralentit, décentre et rend visible ce que le quotidien recouvre. Pas besoin d’aller au sommet d’une montagne — un parc, un jardin ou une fenêtre suffisent.', en: 'Nature acts as a mirror: it slows you down, decentres you and makes visible what daily life covers up. No need to climb a mountain — a park, a garden or a window are enough.' },
  'compass.why.text3': { fr: 'Je l’ai suivie moi-même, puis testée avec des amis, des collègues et des pairs, avant de la proposer.', en: 'I took it myself, then tested it with friends, colleagues and peers, before offering it.' },
  'compass.steps.kicker': { fr: 'Ce que vous allez explorer', en: 'What you will explore' },
  'compass.steps.title': { fr: 'Six pas, une même direction', en: 'Six steps, one direction' },
  'compass.step1': { fr: 'Prendre contact avec la nature comme miroir', en: 'Meeting nature as a mirror' },
  'compass.step2': { fr: 'Identifier vos valeurs profondes', en: 'Identifying your core values' },
  'compass.step3': { fr: 'Reconnaître les histoires qui ne tiennent plus', en: 'Recognising the stories that no longer hold' },
  'compass.step4': { fr: 'Tester vos valeurs sur le terrain de votre pratique', en: 'Testing your values in your practice' },
  'compass.step5': { fr: 'Écrire l’histoire suivante', en: 'Writing the next story' },
  'compass.step6': { fr: 'Ancrer de nouveaux repères au quotidien', en: 'Anchoring new bearings in daily life' },
  'compass.how.kicker': { fr: 'Comment ça se déroule', en: 'How it works' },
  'compass.how.title': { fr: 'En ligne, à votre rythme', en: 'Online, at your own pace' },
  'compass.how.item1': { fr: 'Un parcours en ligne, accessible dès votre inscription', en: 'An online journey, available as soon as you enrol' },
  'compass.how.item2': { fr: 'Des exercices guidés, à faire chez vous et en pleine nature', en: 'Guided exercises, to do at home and outdoors' },
  'compass.how.item3': { fr: 'À votre rythme : quelques heures ou plusieurs semaines', en: 'At your own pace: a few hours or several weeks' },
  'compass.how.item4': { fr: 'Des outils que vous garderez pour la suite de votre pratique', en: 'Tools you will keep for the rest of your practice' },
  'compass.who.text': { fr: 'Elle s’adresse aux leaders, coachs, superviseurs et accompagnants qui sentent que leur manière d’accompagner demande un recentrage — et qui veulent l’ancrer dans quelque chose de vivant, pas de théorique.', en: 'It is for leaders, coaches, supervisors and practitioners who feel their way of accompanying needs re-grounding — and who want to anchor it in something alive, not theoretical.' },
  'compass.cta.title': { fr: 'Retrouvez votre nord', en: 'Find your north' },
  'compass.cta.text': { fr: 'Rejoignez La Boussole des valeurs et commencez dès aujourd’hui à clarifier ce qui vous guide.', en: 'Join The Values Compass and start clarifying today what guides you.' },
  'compass.price': { fr: 'Prix libre : à partir de 27 €, 77 € conseillé, sans plafond (TTC). Accès immédiat et sans limite de durée. Six modules, quelques heures en tout, avec ma voix pour chaque leçon, en français ou en anglais.', en: 'Pay what feels right: from €27, €77 recommended, no ceiling (VAT included). Immediate access with no time limit. Six modules, a few hours in total, with my voice for every lesson, in English or in French.' },
  'compass.priceWhy': { fr: 'Je veux que cette formation soit utile au plus grand nombre, quels que soient ses moyens : cela fait partie de la posture régénérative de RegenB. Quel que soit le montant, vous recevez la formation complète.', en: "I want this course to be useful to as many people as possible, whatever their means: that is part of RegenB's regenerative stance. Whatever you pay, you get the whole course." },
  'compass.who.text2': { fr: "Au fond, cette formation s'adresse à toute personne qui a besoin de se recentrer rapidement autour de valeurs solidement enracinées.", en: 'Ultimately, this course is for anyone who needs to regroup quickly around values that are firmly rooted.' },
  'compass.audio.label': { fr: 'Écouter l’introduction', en: 'Listen to the introduction' },
  'compass.img.hero.alt': { fr: 'Trois randonneurs avec leurs sacs à dos sur un chemin de montagne, face à une vallée dans la brume.', en: 'Three hikers with backpacks walking a mountain path, towards a valley in the mist.' },
  'compass.img.earth.alt': { fr: 'Un séquoia géant dont le tronc a poussé autour d’un rocher de granit, dans une forêt de conifères ensoleillée.', en: 'A giant sequoia whose trunk has grown around a granite boulder, in a sunlit coniferous forest.' },
  'compass.img.water.alt': { fr: 'Une rivière de montagne qui dévale des pierres grises au fond d’une vallée glaciaire, sous un ciel bleu d’été.', en: 'A mountain river cascading over grey stones at the bottom of a glacial valley under a clear summer sky.' },
  'compass.img.air.alt': { fr: 'Un parapente biplace rouge survole des collines vertes et des vallées boisées sous un ciel dégagé, un second parapente au loin.', en: 'A red two-seat paraglider soars above green hills and forested valleys under a clear sky, with a second paraglider in the distance.' },
  'compass.img.fire.alt': { fr: 'Un feu de camp brûlant dans une clairière la nuit, des étincelles s’élevant vers un ciel étoilé entre les silhouettes des sapins.', en: 'A campfire burning in a clearing at night, sparks rising towards a starry sky between the silhouettes of pine trees.' },
  'compass.img.portrait.alt': { fr: 'Josselin Butté, sac à dos sur le dos et bras croisés, debout sur un rocher dans un alpe de montagne.', en: 'Josselin Butté, backpack on and arms crossed, standing on a rock in a mountain meadow.' },
  'compass.img.closing.alt': { fr: 'Un poteau indicateur en bois usé sur une crête de montagne, des sommets enneigés à l’horizon sous un ciel bleu.', en: 'A weathered wooden signpost on a mountain ridge, snow-covered peaks on the horizon under a blue sky.' },

  // Legal Page (/legal)
  'legal.kicker': { fr: 'Informations', en: 'Information' },
  'legal.title': { fr: 'Informations légales', en: 'Legal information' },
  'legal.nav.mentions': { fr: 'Mentions légales', en: 'Legal notice' },
  'legal.nav.privacy': { fr: 'Confidentialité', en: 'Privacy' },
  'legal.nav.cgv': { fr: 'CGV', en: 'Terms of sale' },
  'legal.mentions.editor.title': { fr: 'Éditeur', en: 'Publisher' },
  'legal.mentions.editor.text': { fr: 'Ce site est édité par RegenB France, EURL au capital de 500 euros — 8 route de Barat, 31160 Arbas. SIREN 1026 298 47 (RCS Toulouse, NAF 9609Z). TVA : FR10102629847. Directeur de la publication : Josselin Butté. Contact : josselin@regenb.com.', en: 'This site is published by RegenB France, a private limited company (EURL) with capital of €500 — 8 route de Barat, 31160 Arbas, France. SIREN 1026 298 47 (RCS Toulouse, NAF 9609Z). VAT: FR10102629847. Editorial director: Josselin Butté. Contact: josselin@regenb.com.' },
  'legal.mentions.hosting.title': { fr: 'Hébergement', en: 'Hosting' },
  'legal.mentions.hosting.text': { fr: 'Ce site est hébergé par Lovable, Inc., 2261 Market Street, San Francisco, CA 94114, États-Unis. Le nom de domaine regenb.fr est géré via GoDaddy.', en: 'This site is hosted by Lovable, Inc., 2261 Market Street, San Francisco, CA 94114, USA. The regenb.fr domain name is managed via GoDaddy.' },
  'legal.privacy.data.title': { fr: 'Vos données', en: 'Your data' },
  'legal.privacy.data.text': { fr: 'Je collecte uniquement les données que vous me transmettez volontairement : votre adresse e-mail et, via le formulaire de contact, votre nom, votre e-mail et votre message. Elles servent uniquement à vous répondre et à vous envoyer les informations auxquelles vous avez consenti ; elles ne sont ni vendues ni partagées. Conformément au RGPD, vous disposez d’un droit d’accès, de rectification et d’effacement : écrivez-moi à josselin@regenb.com.', en: 'I collect only the data you share voluntarily: your email address and, via the contact form, your name, email and message. It is used solely to reply to you and to send the information you have consented to; it is never sold or shared. Under GDPR, you have the right to access, rectify and erase your data: write to me at josselin@regenb.com.' },
  'legal.cgv.order.title': { fr: 'Commande et accès', en: 'Order and access' },
  'legal.cgv.withdrawal.title': { fr: 'Droit de rétractation', en: 'Right of withdrawal' },
  'legal.cgv.withdrawal.text': { fr: 'Vous disposez d’un délai de quatorze jours pour vous rétracter, sauf si vous avez commencé la formation avant la fin de ce délai. Écrivez-moi à josselin@regenb.com.', en: 'You have fourteen days to withdraw, unless you have started the course before the end of that period. Write to me at josselin@regenb.com.' },
  'legal.cgv.ip.title': { fr: 'Propriété intellectuelle', en: 'Intellectual property' },
  'legal.cgv.ip.text': { fr: 'L’ensemble des contenus du site et de la formation est protégé. Toute reproduction sans autorisation est interdite.', en: 'All content on the site and in the course is protected. Any reproduction without authorisation is prohibited.' },
  // Carnet
  'nav.carnet': { fr: 'Carnet', en: 'Notebook' },
  'carnet.eyebrow': { fr: 'Carnet de recherche', en: 'Research notebook' },
  'carnet.short': { fr: 'Carnet', en: 'Notebook' },
  'carnet.title': { fr: "Les questions qui me font marcher", en: "The questions that keep me walking" },
  'carnet.intro1': { fr: "Certaines questions ne me lâchent pas. Comment un groupe apprend-il à vraiment s’écouter ? Que devient l’eau une fois la chasse tirée, et pourquoi faire le choix, chez nous, de toilettes sèches ? Qu’est-ce qu’un torrent nous apprend de l’attention ? Pourquoi un mot comme « robustesse » enflamme-t-il soudain tout un pays ?", en: "Some questions won’t let go of me. How does a group truly learn to listen? Where does the water go once we flush, and why choose dry toilets at home? What can a mountain stream teach us about attention? Why does a word like “robustness” suddenly set a whole country alight?" },
  'carnet.intro2': { fr: "Je les suis comme on suit un sentier. Je lis, je relie les sciences du vivant, la pensée complexe et la sociologie, puis j’essaie : en atelier, en supervision, au jardin. Ce que j’apprends finit toujours par nourrir ma pratique, et ce que je vis sur le terrain relance la recherche.", en: "I follow them the way you follow a trail. I read, I connect the life sciences, complexity thinking and sociology, and then I try things out: in workshops, in supervision, in the garden. What I learn always finds its way into my practice, and what I live in the field sends me back to the research." },
  'carnet.intro3': { fr: "Ce carnet garde la trace de ces chemins. Chaque note dit d’où elle vient (souvent d’une conversation), sur quoi elle s’appuie et où j’en suis : en exploration, ou posée. Ce ne sont pas des vérités, mais des points d’étape. Si l’une d’elles vous parle, écrivez-moi : c’est souvent ainsi que commence la suivante.", en: "This notebook keeps a record of those paths. Each note says where it comes from (often a conversation), what it draws on and where my thinking stands: exploring, or settled. They are not truths, but waypoints. If one of them speaks to you, write to me: that is often how the next one begins." },
  'carnet.threads': { fr: "Les fils que je suis", en: "Threads I follow" },
  'carnet.septMarches.title': { fr: 'Sept marches', en: 'Seven walks' },
  'carnet.septMarches.text': { fr: 'Une marche, une question, un geste. Dix minutes suffisent.', en: 'One walk, one question, one gesture. Ten minutes is enough.' },
  'carnet.septMarches.label': { fr: 'Vidéo : une des Sept marches, dans la première neige', en: 'Video: one of the Seven walks, in the first snow' },
  'carnet.septMarches.caption': { fr: 'Sous-titrée', en: 'Subtitled' },
  'carnet.threadList': { fr: "Facilitation|Supervision|Pensée complexe|Sciences du vivant|Permaculture|Syntropie|Biorégionalisme|Cycles de l’eau|Écoute et son|Marche et montagne|Montagne|Randonnée|Bivouac|Leave No Trace", en: "Facilitation|Supervision|Complexity thinking|Life sciences|Permaculture|Syntropy|Bioregionalism|Water cycles|Listening and sound|Walking and mountains|Mountains|Hiking|Bivouac|Leave No Trace" },
  'carnet.status.exploring': { fr: 'En exploration', en: 'Exploring' },
  'carnet.status.settled': { fr: 'Posée', en: 'Settled' },
  'carnet.minutes': { fr: 'min de lecture', en: 'min read' },
  'carnet.otherLangBadge': { fr: 'En anglais', en: 'In French' },
  'carnet.otherLangNote': { fr: 'Cette note n’existe pour l’instant qu’en anglais.', en: 'This note is currently available in French only.' },
  'carnet.ai': { fr: 'J’utilise des outils d’intelligence artificielle pour rassembler et/ou vérifier les sources. L’apprentissage, les heures de cours, de lecture, de réflexion, d’échanges avec pairs, collègues, familles, amis, clients, tout comme le tri, le choix de la méthode de recherche, des positions, émission d’hypothèses sont les miens.', en: 'I use artificial intelligence tools to gather and/or check sources. The learning, the hours of classes, reading, reflection and conversations with peers, colleagues, family, friends and clients, as well as the sorting, the choice of research method, the positions taken and the hypotheses put forward, are my own.' },
  'carnet.empty': { fr: 'La première note arrive bientôt.', en: 'The first note is on its way.' },
  'carnet.back': { fr: '← Carnet de recherche', en: '← Research notebook' },
  'carnet.noteEyebrow': { fr: 'Note de recherche', en: 'Research note' },
  'carnet.box.essentiel': { fr: 'L’essentiel', en: 'In short' },
  'carnet.box.accompagnement': { fr: 'Et pour l’accompagnement\u00A0?', en: 'And for facilitation?' },
  'carnet.references': { fr: 'Références', en: 'References' },
  'carnet.cta.title': { fr: 'Cette note vous parle\u00A0?', en: 'Does this note speak to you?' },
  'carnet.cta.text': { fr: 'Écrivez-moi\u00A0: vos questions et vos désaccords nourrissent la suite. Pour recevoir les prochaines notes, abonnez-vous à la lettre.', en: 'Write to me: your questions and disagreements feed what comes next. To receive future notes, subscribe to the letter.' },
  'carnet.cta.letter': { fr: 'Recevoir la lettre', en: 'Read Continuo' },
  'carnet.cta.write': { fr: 'Écrire à Josselin', en: 'Write to Josselin' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  /** Localize a French public path (e.g. '/boussole', '/#letter') to the current language. */
  lp: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const setAlternate = (hreflang: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`);
  if (!el) {
    el = document.createElement('link');
    el.rel = 'alternate';
    el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const language: Language = langFromPath(pathname);

  const setLanguage = (lang: Language) => {
    const isLibrary = pathname === '/carnet/bibliotheque' || pathname === '/en/notebook/library';
    if (lang !== language) navigate(localizePath(pathname + (isLibrary ? hash : ''), lang));
  };

  useEffect(() => {
    document.documentElement.lang = language;
    const fr = SITE_ORIGIN + localizePath(pathname, 'fr');
    const en = SITE_ORIGIN + localizePath(pathname, 'en');
    setAlternate('fr', fr);
    setAlternate('en', en);
    setAlternate('x-default', fr);
  }, [language, pathname]);

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language];
  };

  const lp = (path: string) => localizePath(path, language);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, lp }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
