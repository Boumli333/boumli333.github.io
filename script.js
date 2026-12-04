/* =========================================================
   ÉDITE CES DONNÉES POUR PERSONNALISER LE SITE
   (utilisées par skills.html et projects.html)
   ========================================================= */

const SKILLS = [
  { name: "Python", level: 4 },
  { name: "WordPress", level: 4 },
  { name: "C#", level: 3 },
  { name: "HTML", level: 3 },
  { name: "CSS", level: 3 },
  { name: "PHP", level: 3 },
  { name: "Unity", level: 3 },
  { name: "JavaScript", level: 2 },
  { name: "Bash", level: 2 },
];

const PROFILE_LANGUAGES = {
  fr: [
    { name: "Anglais", level: "Avancé" },
    { name: "Allemand", level: "Intermédiaire" },
    { name: "Breton", level: "Débutant" },
  ],
  en: [
    { name: "English", level: "Advanced" },
    { name: "German", level: "Intermediate" },
    { name: "Breton", level: "Beginner" },
  ],
  es: [
    { name: "Inglés", level: "Avanzado" },
    { name: "Alemán", level: "Intermedio" },
    { name: "Bretón", level: "Principiante" },
  ],
  de: [
    { name: "Englisch", level: "Fortgeschritten" },
    { name: "Deutsch", level: "Mittelstufe" },
    { name: "Bretonisch", level: "Anfänger" },
  ],
  pt: [
    { name: "Inglês", level: "Avançado" },
    { name: "Alemão", level: "Intermédio" },
    { name: "Bretão", level: "Iniciante" },
  ],
  it: [
    { name: "Inglese", level: "Avanzato" },
    { name: "Tedesco", level: "Intermedio" },
    { name: "Bretone", level: "Principiante" },
  ],
  nl: [
    { name: "Engels", level: "Gevorderd" },
    { name: "Duits", level: "Gemiddeld" },
    { name: "Bretons", level: "Beginner" },
  ],
};

// Pré-remplis depuis le CV — remplace "link" par tes vraies URLs (GitHub, démo…)
// Chaque projet a un nom/description/tags par langue (fr/en) ; le lien est partagé.
const PROJECTS = [
  {
    link: "stage.html",
    fr: { name: "Stage — IP Développement", desc: "Présentation de mon stage : l'entreprise IP Développement et les missions que j'y ai menées.", tags: ["Stage"] },
    en: { name: "Internship — IP Développement", desc: "Overview of my internship: the company IP Développement and the tasks I worked on.", tags: ["Internship"] },
    es: { name: "Prácticas — IP Développement", desc: "Presentación de mis prácticas: la empresa IP Développement y las tareas que realicé.", tags: ["Prácticas"] },
    de: { name: "Praktikum — IP Développement", desc: "Mein Praktikum: das Unternehmen IP Développement und meine Aufgaben dort.", tags: ["Praktikum"] },
    pt: { name: "Estágio — IP Développement", desc: "Apresentação do meu estágio: a empresa IP Développement e as tarefas que realizei.", tags: ["Estágio"] },
    it: { name: "Stage — IP Développement", desc: "Presentazione del mio stage: l’azienda IP Développement e le attività svolte.", tags: ["Stage"] },
    nl: { name: "Stage — IP Développement", desc: "Over mijn stage: het bedrijf IP Développement en de taken die ik uitvoerde.", tags: ["Stage"] },
  },
  {
    link: "#",
    fr: { name: "Dijkstra Métro", desc: "Optimiseur de trajet dans le métro parisien basé sur l'algorithme de Dijkstra.", tags: ["Python", "Algo"] },
    en: { name: "Paris Metro Optimizer", desc: "Route optimizer for the Paris metro, built on Dijkstra's algorithm.", tags: ["Python", "Algorithm"] },
    es: { name: "Metro Dijkstra", desc: "Optimizador de rutas del metro de París basado en el algoritmo de Dijkstra.", tags: ["Python", "Algoritmo"] },
    de: { name: "Dijkstra-Metro", desc: "Routenoptimierer für die Pariser Metro auf Basis des Dijkstra-Algorithmus.", tags: ["Python", "Algorithmus"] },
    pt: { name: "Metrô Dijkstra", desc: "Otimizador de trajetos no metrô de Paris baseado no algoritmo de Dijkstra.", tags: ["Python", "Algoritmo"] },
    it: { name: "Metro Dijkstra", desc: "Ottimizzatore di percorsi nella metro di Parigi basato sull’algoritmo di Dijkstra.", tags: ["Python", "Algoritmo"] },
    nl: { name: "Dijkstra-metro", desc: "Routeoptimalisatie voor de metro van Parijs op basis van het algoritme van Dijkstra.", tags: ["Python", "Algoritme"] },
  },
  {
    link: "#",
    fr: { name: "Football Manager", desc: "Jeu de gestion de club de football inspiré de Football Manager.", tags: ["Python"] },
    en: { name: "Football Manager", desc: "A football club management game inspired by Football Manager.", tags: ["Python"] },
    es: { name: "Football Manager", desc: "Juego de gestión de un club de fútbol inspirado en Football Manager.", tags: ["Python"] },
    de: { name: "Football Manager", desc: "Fußball-Managerspiel, inspiriert von Football Manager.", tags: ["Python"] },
    pt: { name: "Football Manager", desc: "Jogo de gestão de um clube de futebol inspirado em Football Manager.", tags: ["Python"] },
    it: { name: "Football Manager", desc: "Gioco gestionale di una squadra di calcio ispirato a Football Manager.", tags: ["Python"] },
    nl: { name: "Football Manager", desc: "Voetbalmanagementspel geïnspireerd op Football Manager.", tags: ["Python"] },
  },
  {
    link: "#",
    fr: { name: "FUT Card Generator", desc: "Page web permettant de générer sa propre carte FIFA Ultimate Team.", tags: ["HTML", "JS"] },
    en: { name: "FUT Card Generator", desc: "A web page that generates your own FIFA Ultimate Team card.", tags: ["HTML", "JS"] },
    es: { name: "Generador de cartas FUT", desc: "Página web para generar tu propia carta de FIFA Ultimate Team.", tags: ["HTML", "JS"] },
    de: { name: "FUT-Kartengenerator", desc: "Webseite zum Erstellen der eigenen FIFA-Ultimate-Team-Karte.", tags: ["HTML", "JS"] },
    pt: { name: "Gerador de cartas FUT", desc: "Página web para gerar a sua própria carta FIFA Ultimate Team.", tags: ["HTML", "JS"] },
    it: { name: "Generatore di carte FUT", desc: "Pagina web per creare la propria carta FIFA Ultimate Team.", tags: ["HTML", "JS"] },
    nl: { name: "FUT-kaartgenerator", desc: "Webpagina om je eigen FIFA Ultimate Team-kaart te maken.", tags: ["HTML", "JS"] },
  },
  {
    link: "#",
    fr: { name: "Jeu du Craps", desc: "Implémentation du jeu de dés « Craps » avec gestion des mises.", tags: ["C#"] },
    en: { name: "Craps Game", desc: "Implementation of the dice game Craps, with bet management.", tags: ["C#"] },
    es: { name: "Juego de Craps", desc: "Implementación del juego de dados Craps con gestión de apuestas.", tags: ["C#"] },
    de: { name: "Craps-Spiel", desc: "Umsetzung des Würfelspiels Craps mit Verwaltung der Einsätze.", tags: ["C#"] },
    pt: { name: "Jogo de Craps", desc: "Implementação do jogo de dados Craps com gestão de apostas.", tags: ["C#"] },
    it: { name: "Gioco del Craps", desc: "Implementazione del gioco di dadi Craps con gestione delle puntate.", tags: ["C#"] },
    nl: { name: "Craps-spel", desc: "Implementatie van het dobbelspel Craps met inzetbeheer.", tags: ["C#"] },
  },
  {
    link: "#",
    fr: { name: "Gestion Course Cycliste", desc: "Site web de gestion d'une course de cyclisme (coureurs, étapes, classements).", tags: ["HTML", "PHP", "CSS"] },
    en: { name: "Cycling Race Manager", desc: "A website to manage a cycling race (riders, stages, standings).", tags: ["HTML", "PHP", "CSS"] },
    es: { name: "Gestión de carrera ciclista", desc: "Web para gestionar una carrera ciclista (corredores, etapas, clasificaciones).", tags: ["HTML", "PHP", "CSS"] },
    de: { name: "Radrennen-Verwaltung", desc: "Website zur Verwaltung eines Radrennens (Fahrer, Etappen, Wertungen).", tags: ["HTML", "PHP", "CSS"] },
    pt: { name: "Gestão de corrida de ciclismo", desc: "Site para gerir uma corrida de ciclismo (ciclistas, etapas, classificações).", tags: ["HTML", "PHP", "CSS"] },
    it: { name: "Gestione corsa ciclistica", desc: "Sito per gestire una corsa ciclistica (corridori, tappe, classifiche).", tags: ["HTML", "PHP", "CSS"] },
    nl: { name: "Beheer wielerwedstrijd", desc: "Website om een wielerwedstrijd te beheren (renners, etappes, klassementen).", tags: ["HTML", "PHP", "CSS"] },
  },
  {
    link: "#",
    fr: { name: "Jeu Unity", desc: "Petit jeu développé sous Unity dans le cadre du BTS SIO.", tags: ["Unity", "C#"] },
    en: { name: "Unity Game", desc: "A small game built in Unity as part of the BTS SIO program.", tags: ["Unity", "C#"] },
    es: { name: "Juego Unity", desc: "Pequeño juego desarrollado en Unity durante el BTS SIO.", tags: ["Unity", "C#"] },
    de: { name: "Unity-Spiel", desc: "Kleines Spiel, im Rahmen des BTS SIO mit Unity entwickelt.", tags: ["Unity", "C#"] },
    pt: { name: "Jogo Unity", desc: "Pequeno jogo desenvolvido em Unity no âmbito do BTS SIO.", tags: ["Unity", "C#"] },
    it: { name: "Gioco Unity", desc: "Piccolo gioco sviluppato in Unity nell’ambito del BTS SIO.", tags: ["Unity", "C#"] },
    nl: { name: "Unity-game", desc: "Kleine game, in Unity ontwikkeld tijdens de BTS SIO.", tags: ["Unity", "C#"] },
  },
  {
    link: "https://naohed.fr/",
    fr: { name: "Site Nao'Hed", desc: "Site web de l'association Nao'Hed, dont Lucas est président-fondateur.", tags: ["Web", "Asso"] },
    en: { name: "Nao'Hed Website", desc: "Website for Nao'Hed, the association Lucas founded and presides over.", tags: ["Web", "Club"] },
    es: { name: "Web de Nao'Hed", desc: "Sitio web de la asociación Nao'Hed, de la que Lucas es presidente fundador.", tags: ["Web", "Asociación"] },
    de: { name: "Nao'Hed-Website", desc: "Website des Vereins Nao'Hed, den Lucas gegründet hat und leitet.", tags: ["Web", "Verein"] },
    pt: { name: "Site da Nao'Hed", desc: "Site da associação Nao'Hed, da qual Lucas é presidente-fundador.", tags: ["Web", "Associação"] },
    it: { name: "Sito di Nao'Hed", desc: "Sito dell’associazione Nao'Hed, di cui Lucas è presidente fondatore.", tags: ["Web", "Associazione"] },
    nl: { name: "Website Nao'Hed", desc: "Website van de vereniging Nao'Hed, die Lucas oprichtte en voorzit.", tags: ["Web", "Vereniging"] },
  },
];

// Certifications — même structure que PROJECTS.
// "link" : URL ou chemin du certificat (ex : "certificats/mon-certificat.pdf" ou "https://…"), "#" = pas encore de lien.
// Remplace les deux exemples ci-dessous par tes vraies certifications.
const CERTIFICATIONS = [
  {
    link: "https://tryhackme.com/p/debruyne.lucas",
    fr: { name: "TryHackMe", desc: "85 Salles complétées et 12534 points à l'heure actuelle, voici mon profil !", tags: ["Cybersecurité"] },
    en: { name: "TryHackMe", desc: "85 rooms completed and 12,534 points so far: here is my profile!", tags: ["Cybersecurity"] },
    es: { name: "TryHackMe", desc: "85 salas completadas y 12 534 puntos hasta ahora: ¡este es mi perfil!", tags: ["Ciberseguridad"] },
    de: { name: "TryHackMe", desc: "Bisher 85 Räume abgeschlossen und 12.534 Punkte: hier ist mein Profil!", tags: ["Cybersicherheit"] },
    pt: { name: "TryHackMe", desc: "85 salas concluídas e 12 534 pontos até agora: este é o meu perfil!", tags: ["Cibersegurança"] },
    it: { name: "TryHackMe", desc: "85 stanze completate e 12.534 punti finora: ecco il mio profilo!", tags: ["Cybersicurezza"] },
    nl: { name: "TryHackMe", desc: "Tot nu toe 85 rooms voltooid en 12.534 punten: dit is mijn profiel!", tags: ["Cybersecurity"] },
  },
  {
    link: "https://canva.link/ae6avkee0s8nx7b",
    fr: { name: "Mon Projet Professionnel", desc: "Voici la présentation de mon projet professionnel avec les certifications passées en 1ere année de BTS SIO SLAM", tags: ["À compléter"] },
    en: { name: "My Career Plan", desc: "A presentation of my career plan, with the certifications taken during the 1st year of BTS SIO SLAM.", tags: ["To be completed"] },
    es: { name: "Mi proyecto profesional", desc: "Presentación de mi proyecto profesional con las certificaciones obtenidas en el 1er año de BTS SIO SLAM.", tags: ["Por completar"] },
    de: { name: "Mein Berufsprojekt", desc: "Präsentation meines Berufsprojekts mit den Zertifizierungen aus dem 1. Jahr des BTS SIO SLAM.", tags: ["Noch offen"] },
    pt: { name: "O meu projeto profissional", desc: "Apresentação do meu projeto profissional com as certificações realizadas no 1.º ano do BTS SIO SLAM.", tags: ["A completar"] },
    it: { name: "Il mio progetto professionale", desc: "Presentazione del mio progetto professionale con le certificazioni sostenute nel 1º anno di BTS SIO SLAM.", tags: ["Da completare"] },
    nl: { name: "Mijn loopbaanplan", desc: "Presentatie van mijn loopbaanplan met de certificeringen uit het 1e jaar van BTS SIO SLAM.", tags: ["Aan te vullen"] },
  },
];

/* =========================================================
   TRADUCTIONS (FR / EN) — ajoute une langue en dupliquant un bloc
   et en l'ajoutant aussi à LANG_META plus bas.
   ========================================================= */

const TRANSLATIONS = {
  fr: {
    "nav.home": "ACCUEIL",
    "nav.profile": "PROFIL",
    "nav.pokedex": "COMPÉTENCES",
    "nav.education": "FORMATION",
    "nav.experience": "EXPéRIENCE",
    "nav.projects": "PROJETS",
    "nav.cv": "CV",
    "nav.contact": "CONTACT",
    "nav.menu": "MENU",
    "nav.close": "FERMER",

    "status.home": "ACCUEIL",
    "status.profile": "PROFIL",
    "status.pokedex": "COMPÉTENCES",
    "status.education": "FORMATION",
    "status.experience": "EXPÉRIENCE",
    "status.projects": "PROJETS",
    "status.cv": "CV",
    "status.contact": "CONTACT",

    "footer.tagline": "Portfolio de Lucas Debruyne — thème Pokémon Émeraude",

    "home.dialog.who": "LUCAS :",
    "home.intro": "Étudiant en BTS SIO SLAM, à la recherche d'une alternance en développement informatique dès septembre 2027.",
    "home.trainercard.title": "APERÇU",
    "home.trainercard.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Recherche alternance dès septembre 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Musique",
    "home.badge.football": "Football",
    "home.quick.profile.label": "PROFIL",
    "home.quick.profile.desc": "Qui je suis, en bref",
    "home.quick.pokedex.label": "COMPÉTENCES",
    "home.quick.pokedex.desc": "Compétences & langues",
    "home.quick.education.label": "FORMATION",
    "home.quick.education.desc": "Mon parcours scolaire",
    "home.quick.projects.label": "PROJETS",
    "home.quick.projects.desc": "Mes réalisations techniques",
    "home.quick.certs.label": "CERTIFICATIONS",
    "home.quick.certs.desc": "Toutes mes certifications",
    "home.quick.cv.label": "CV",
    "home.quick.cv.desc": "Télécharger le PDF",
    "home.quick.contact.label": "CONTACT",
    "home.quick.contact.desc": "Mes coordonnées",

    "about.section.title": "À PROPOS",
    "about.dialog.who": "À PROPOS :",
    "about.intro": "Étudiant en 1<sup>ère</sup> année de BTS SIO, spécialité SLAM (Solutions Logicielles et Applications Métiers), au Lycée Carcouet à Nantes. Je recherche une alternance à partir de septembre 2027 en développement informatique.",
    "about.badge.foot": "FOOT",
    "about.badge.code": "CODE",
    "about.badge.music": "MUSIQUE",
    "about.badge.design": "GRAPHISME",

    "skills.title.tech": "COMPÉTENCES TECHNIQUES",
    "skills.title.languages": "LANGUES",

    "education.section.title": "ITINÉRAIRE — ÉDUCATION",
    "education.bts.date": "SEPT. 2025 — JUIN 2027",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>Développement d'applications web/mobile (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>Conception et maintenance de bases de données (MySQL, SQL Server)</li>
        <li>Analyse des besoins utilisateurs et rédaction de documents techniques</li>
        <li>Apprentissage du framework web Bootstrap</li>
        <li>Mise en place, test et déploiement d'applications métiers</li>
        <li>Réalisations : jeu Unity, jeu du Craps en C#, site de gestion de course cycliste (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "SEPT. 2022 — JUILLET 2025",
    "education.bac.title": "Bac général — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>Bases solides en algorithmique et programmation (Python majoritairement)</li>
        <li>Conception de programmes : fonctions, structures de données, récursivité</li>
        <li>Compréhension des architectures informatiques (réseaux, systèmes, bases de données)</li>
        <li>Raisonnement mathématique, logique, statistiques et modélisation</li>
        <li>Réalisations : optimiseur de trajet dans le métro parisien (algorithme de Dijkstra), jeu type « Football Manager » en Python, générateur de carte FIFA Ultimate Team (HTML/JS)</li>
      `,

    "experience.section.title": "ASSOCIATIF",
    "experience.naohed.date": "JANVIER 2025 — AUJOURD'HUI",
    "experience.naohed.title": "Président — Fondateur, Nao'Hed (Nantes)",
    "experience.naohed.list": `
      <li>Développement et maintenance des pages web de l'association</li>
      <li>Création de plus de 270 visuels et publications (Instagram, Twitter/X, Facebook)</li>
      `,

    "nav.internship": "STAGE",
    "status.internship": "STAGE",
    "stage.company.title": "L'ENTREPRISE — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement est l'entreprise dans laquelle j'ai effectué mon stage.</p>
      <ul class="stage-facts">
        <li><b>Secteur</b> : Vente de matériel informatique réseau</li>
        <li><b>Lieu</b> : 1 agence à Nantes (Treillières), 1 agence à Béziers</li>
        <li><b>Nombre d'employés</b> : 2</li>
        <li><b>Projet sur lequel on a travaillé</b> :</li>
      </ul>
      `,
    "stage.work.title": "CE QUE J'AI FAIT",
    "stage.work.text": `
      <p>Pendant mon stage, j'ai travaillé sur la partie Backend (celle que vous voyez en jaune sur le schéma). Concrètement, j'ai normalisé les appels API des fournisseurs pour les rendre compatibles avec notre API et j'ai construit les appels API vers les fournisseurs pour extraire les informations des produits que nous vendons auprès du fournisseur.</p>
      <p class="stage-techs"><b>Technologies utilisées</b> : <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "Ajoute une photo ici",
    "experience.internship.date": "[Dates du stage]",
    "experience.internship.title": "Stagiaire Développeur Backend — IP Développement",
    "experience.internship.list": `
      <li>Normalisation des appels API des fournisseurs pour les rendre compatibles avec notre API</li>
      <li>Construction des appels API vers les fournisseurs pour extraire les informations des produits vendus</li>
      <li>Technologies : Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "Voir le détail du stage →",

    "projects.hero.title": "PROJETS",
    "projects.section.title": "PROJETS INFORMATIQUES",
    "projects.btn.party": "COMPÉTENCES",
    "projects.btn.close": "RETOUR",
    "projects.empty.hint": "Clique sur un projet<br>dans la boîte →",
    "projects.note": "Note pour Lucas : cette liste est pré-remplie à partir de ton CV. Ouvre script.js et modifie le tableau PROJECTS tout en haut du fichier pour ajouter tes vrais liens (GitHub, démo…), changer les descriptions ou ajouter de nouveaux projets — toutes les pages du site se mettent à jour automatiquement.",
    "projects.count.suffix": "PROJETS",
    "projects.link.pending": "LIEN À VENIR",
    "projects.link.view": "VOIR LE PROJET",
    "projects.data.label": "DÉTAIL DU PROJET",
    "projects.filter.all": "TOUS",
    "nav.certifications": "CERTIFICATIONS",
    "status.certifications": "CERTIFICATIONS",
    "certs.section.title": "MES CERTIFICATIONS",
    "certs.empty.hint": "Clique sur une certification<br>dans la boîte →",
    "certs.count.suffix": "CERTIFICATIONS",
    "certs.data.label": "DÉTAIL",
    "certs.link.pending": "LIEN À VENIR",
    "certs.link.view": "VOIR LE CERTIFICAT",

    "cv.section.title": "CURRICULUM VITAE",
    "cv.intro": "Retrouve l'intégralité de mon parcours, mes compétences et mes coordonnées dans mon CV.",
    "cv.download.button": "TÉLÉCHARGER LE CV",
    "cv.item.formation.label": "FORMATION",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "COMPÉTENCES",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "LANGUES",
    "cv.item.languages.value": "Anglais, Allemand, Breton",
    "cv.item.passions.label": "PASSIONS",
    "cv.item.passions.value": "Football, Musique, Graphisme",

    "contact.section.title": "CONTACT",
    "contact.label.email": "E-MAIL",
    "contact.label.location": "LOCALISATION",
    "contact.value.location": "Nort-sur-Erdre, France",
    "contact.note": "Note pour Lucas : ton numéro de téléphone et ton adresse complète (présents sur ton CV) ne sont pas affichés ici. Comme c'est un usage personnel, ajoute-les directement dans ce fichier si tu veux qu'ils apparaissent, ou remplace par tes liens GitHub / LinkedIn.",
  },

  en: {
    "nav.home": "HOME",
    "nav.profile": "PROFILE",
    "nav.pokedex": "POKéDEX",
    "nav.education": "EDUCATION",
    "nav.experience": "EXPERIENCE",
    "nav.projects": "PROJECTS",
    "nav.cv": "CV",
    "nav.contact": "CONTACT",
    "nav.menu": "MENU",
    "nav.close": "CLOSE",

    "status.home": "HOME",
    "status.profile": "PROFILE",
    "status.pokedex": "POKÉDEX",
    "status.education": "EDUCATION",
    "status.experience": "EXPERIENCE",
    "status.projects": "PROJECTS",
    "status.cv": "CV",
    "status.contact": "CONTACT",

    "footer.tagline": "Lucas Debruyne's portfolio — Pokémon Emerald theme",

    "home.dialog.who": "LUCAS:",
    "home.intro": "First-year BTS SIO SLAM student, looking for a work-study placement in software development starting September 2027.",
    "home.trainercard.title": "OVERVIEW",
    "home.trainercard.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Looking for a work-study placement from September 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Music",
    "home.badge.football": "Football",
    "home.quick.profile.label": "PROFILE",
    "home.quick.profile.desc": "Who I am, in short",
    "home.quick.pokedex.label": "POKÉDEX",
    "home.quick.pokedex.desc": "Skills & languages",
    "home.quick.education.label": "EDUCATION",
    "home.quick.education.desc": "My academic background",
    "home.quick.projects.label": "PROJECTS",
    "home.quick.projects.desc": "My technical work",
    "home.quick.certs.label": "CERTIFICATIONS",
    "home.quick.certs.desc": "All my certifications",
    "home.quick.cv.label": "CV",
    "home.quick.cv.desc": "Download the PDF",
    "home.quick.contact.label": "CONTACT",
    "home.quick.contact.desc": "My contact details",

    "about.section.title": "ABOUT",
    "about.dialog.who": "ABOUT ME:",
    "about.intro": "First-year BTS SIO student, SLAM track (Software Solutions and Business Applications), at Lycée Carcouet in Nantes. I'm looking for a work-study placement (alternance) in software development starting September 2027.",
    "about.badge.foot": "FOOTBALL",
    "about.badge.code": "CODE",
    "about.badge.music": "MUSIC",
    "about.badge.design": "DESIGN",

    "skills.title.tech": "TECHNICAL SKILLS",
    "skills.title.languages": "LANGUAGES",

    "education.section.title": "JOURNEY — EDUCATION",
    "education.bts.date": "SEPT. 2025 — JUNE 2027",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>Web/mobile application development (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>Database design and maintenance (MySQL, SQL Server)</li>
        <li>User needs analysis and technical documentation</li>
        <li>Learning the Bootstrap web framework</li>
        <li>Testing and deployment of business applications</li>
        <li>Projects: a Unity game, a Craps dice game in C#, a cycling race management website (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "SEPT. 2022 — JULY 2025",
    "education.bac.title": "General Baccalaureate — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>Solid foundations in algorithms and programming (mostly Python)</li>
        <li>Program design: functions, data structures, recursion</li>
        <li>Understanding of computer architecture (networks, systems, databases)</li>
        <li>Mathematical and logical reasoning, statistics and modelling</li>
        <li>Projects: a Paris metro route optimizer (Dijkstra's algorithm), a "Football Manager"-style game in Python, a FIFA Ultimate Team card generator (HTML/JS)</li>
      `,

    "experience.section.title": "VOLUNTEER WORK",
    "experience.naohed.date": "JANUARY 2025 — PRESENT",
    "experience.naohed.title": "President — Founder, Nao'Hed (Nantes)",
    "experience.naohed.list": `
      <li>Development and maintenance of the association's web pages</li>
      <li>Creation of more than 270 visuals and posts (Instagram, Twitter/X, Facebook)</li>
      `,

    "nav.internship": "INTERNSHIP",
    "status.internship": "INTERNSHIP",
    "stage.company.title": "THE COMPANY — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement is the company where I completed my internship.</p>
      <ul class="stage-facts">
        <li><b>Industry</b>: Sale of networking IT equipment</li>
        <li><b>Location</b>: 1 office in Nantes (Treillières), 1 office in Béziers</li>
        <li><b>Number of employees</b>: 2</li>
        <li><b>Project we worked on</b>:</li>
      </ul>
      `,
    "stage.work.title": "WHAT I DID",
    "stage.work.text": `
      <p>During my internship, I worked on the Backend part (the one shown in yellow on the diagram). Specifically, I normalized the suppliers' API calls to make them compatible with our API, and I built the API calls to the suppliers to extract information about the products we sell through them.</p>
      <p class="stage-techs"><b>Technologies used</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "Add a photo here",
    "experience.internship.date": "[Internship dates]",
    "experience.internship.title": "Backend Developer Intern — IP Développement",
    "experience.internship.list": `
      <li>Normalized suppliers' API calls to make them compatible with our API</li>
      <li>Built the API calls to suppliers to extract information about the products sold</li>
      <li>Technologies: Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "See internship details →",

    "projects.hero.title": "PROJECTS",
    "projects.section.title": "IT PROJECTS",
    "projects.btn.party": "SKILLS",
    "projects.btn.close": "BACK",
    "projects.empty.hint": "Click a project<br>in the box →",
    "projects.note": "Note for Lucas: this list is pre-filled from your CV. Open script.js and edit the PROJECTS array near the top of the file to add your real links (GitHub, demo…), change the descriptions, or add new projects — every page updates automatically.",
    "projects.count.suffix": "PROJECTS",
    "projects.link.pending": "LINK COMING SOON",
    "projects.link.view": "VIEW PROJECT",
    "projects.data.label": "PROJECT DETAILS",
    "projects.filter.all": "ALL",
    "nav.certifications": "CERTIFICATIONS",
    "status.certifications": "CERTIFICATIONS",
    "certs.section.title": "MY CERTIFICATIONS",
    "certs.empty.hint": "Click a certification<br>in the box →",
    "certs.count.suffix": "CERTIFICATIONS",
    "certs.data.label": "DETAILS",
    "certs.link.pending": "LINK COMING SOON",
    "certs.link.view": "VIEW CERTIFICATE",

    "cv.section.title": "CV",
    "cv.intro": "Find my full background, skills, and contact details in my CV.",
    "cv.download.button": "DOWNLOAD CV",
    "cv.item.formation.label": "EDUCATION",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "SKILLS",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "LANGUAGES",
    "cv.item.languages.value": "English, German, Breton",
    "cv.item.passions.label": "INTERESTS",
    "cv.item.passions.value": "Football, Music, Design",

    "contact.section.title": "CONTACT",
    "contact.label.email": "EMAIL",
    "contact.label.location": "LOCATION",
    "contact.value.location": "Nort-sur-Erdre, France",
    "contact.note": "Note for Lucas: your phone number and full address (from your CV) aren't shown here. Since this is for personal use, add them directly in this file if you want them to appear, or swap them for your GitHub / LinkedIn links.",
  },

  es: {
    "nav.home": "INICIO",
    "nav.profile": "PERFIL",
    "nav.pokedex": "HABILIDADES",
    "nav.education": "FORMACIÓN",
    "nav.experience": "EXPERIENCIA",
    "nav.internship": "PRÁCTICAS",
    "nav.projects": "PROYECTOS",
    "nav.certifications": "CERTIFICADOS",
    "nav.cv": "CV",
    "nav.contact": "CONTACTO",
    "nav.menu": "MENÚ",
    "nav.close": "CERRAR",
    "status.home": "INICIO",
    "status.profile": "PERFIL",
    "status.pokedex": "HABILIDADES",
    "status.education": "FORMACIÓN",
    "status.experience": "EXPERIENCIA",
    "status.internship": "PRÁCTICAS",
    "status.projects": "PROYECTOS",
    "status.certifications": "CERTIFICADOS",
    "status.cv": "CV",
    "status.contact": "CONTACTO",
    "footer.tagline": "Portafolio de Lucas Debruyne — tema Pokémon Esmeralda",
    "home.dialog.who": "LUCAS:",
    "home.intro": "Estudiante de BTS SIO SLAM, busco una formación en alternancia en desarrollo informático a partir de septiembre de 2027.",
    "home.trainercard.title": "RESUMEN",
    "home.trainercard.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Busco alternancia desde septiembre de 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Música",
    "home.badge.football": "Fútbol",
    "home.quick.profile.label": "PERFIL",
    "home.quick.pokedex.label": "HABILIDADES",
    "home.quick.education.label": "FORMACIÓN",
    "home.quick.projects.label": "PROYECTOS",
    "home.quick.cv.label": "CV",
    "home.quick.contact.label": "CONTACTO",
    "home.quick.certs.label": "CERTIFICADOS",
    "home.quick.profile.desc": "Quién soy, en breve",
    "home.quick.pokedex.desc": "Habilidades e idiomas",
    "home.quick.education.desc": "Mi trayectoria académica",
    "home.quick.projects.desc": "Mis trabajos técnicos",
    "home.quick.certs.desc": "Todos mis certificados",
    "home.quick.cv.desc": "Descargar el PDF",
    "home.quick.contact.desc": "Mis datos de contacto",
    "about.section.title": "SOBRE MÍ",
    "about.dialog.who": "SOBRE MÍ:",
    "about.intro": "Estudiante de 1<sup>er</sup> año de BTS SIO, especialidad SLAM (Soluciones de Software y Aplicaciones Empresariales), en el Lycée Carcouet de Nantes. Busco una formación en alternancia en desarrollo informático a partir de septiembre de 2027.",
    "about.badge.foot": "FÚTBOL",
    "about.badge.code": "CÓDIGO",
    "about.badge.music": "MÚSICA",
    "about.badge.design": "DISEÑO",
    "skills.title.tech": "HABILIDADES TÉCNICAS",
    "skills.title.languages": "IDIOMAS",
    "education.section.title": "ITINERARIO — EDUCACIÓN",
    "education.bts.date": "SEPT. 2025 — JUNIO 2027",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>Desarrollo de aplicaciones web y móviles (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>Diseño y mantenimiento de bases de datos (MySQL, SQL Server)</li>
        <li>Análisis de las necesidades de los usuarios y redacción de documentación técnica</li>
        <li>Aprendizaje del framework web Bootstrap</li>
        <li>Implantación, pruebas y despliegue de aplicaciones empresariales</li>
        <li>Proyectos: juego en Unity, juego de dados Craps en C#, web de gestión de una carrera ciclista (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "SEPT. 2022 — JULIO 2025",
    "education.bac.title": "Bachillerato general francés — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>Bases sólidas de algoritmia y programación (principalmente Python)</li>
        <li>Diseño de programas: funciones, estructuras de datos, recursividad</li>
        <li>Comprensión de las arquitecturas informáticas (redes, sistemas, bases de datos)</li>
        <li>Razonamiento matemático, lógica, estadística y modelización</li>
        <li>Proyectos: optimizador de rutas del metro de París (algoritmo de Dijkstra), juego tipo «Football Manager» en Python, generador de cartas FIFA Ultimate Team (HTML/JS)</li>
      `,
    "experience.section.title": "VOLUNTARIADO",
    "experience.naohed.date": "ENERO 2025 — ACTUALIDAD",
    "experience.naohed.title": "Presidente — Fundador, Nao'Hed (Nantes)",
    "experience.naohed.list": `
        <li>Desarrollo y mantenimiento de las páginas web de la asociación</li>
        <li>Creación de más de 270 diseños y publicaciones (Instagram, Twitter/X, Facebook)</li>
      `,
    "stage.company.title": "LA EMPRESA — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement es la empresa donde hice mis prácticas.</p>
      <ul class="stage-facts">
        <li><b>Sector</b>: Venta de equipos informáticos de red</li>
        <li><b>Ubicación</b>: 1 agencia en Nantes (Treillières), 1 agencia en Béziers</li>
        <li><b>Número de empleados</b>: 2</li>
        <li><b>Proyecto en el que trabajamos</b>:</li>
      </ul>
      `,
    "stage.work.title": "LO QUE HICE",
    "stage.work.text": `
      <p>Durante mis prácticas trabajé en la parte Backend (la que se ve en amarillo en el esquema). En concreto, normalicé las llamadas API de los proveedores para hacerlas compatibles con nuestra API y construí las llamadas API a los proveedores para extraer la información de los productos que vendemos a través de ellos.</p>
      <p class="stage-techs"><b>Tecnologías utilizadas</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "Añade una foto aquí",
    "experience.internship.date": "[Fechas de las prácticas]",
    "experience.internship.title": "Desarrollador Backend en prácticas — IP Développement",
    "experience.internship.list": `
        <li>Normalización de las llamadas API de los proveedores para hacerlas compatibles con nuestra API</li>
        <li>Construcción de llamadas API a los proveedores para extraer información de los productos vendidos</li>
        <li>Tecnologías: Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "Ver el detalle de las prácticas →",
    "projects.hero.title": "PROYECTOS",
    "projects.section.title": "PROYECTOS INFORMÁTICOS",
    "projects.btn.party": "HABILIDADES",
    "projects.btn.close": "VOLVER",
    "projects.empty.hint": "Haz clic en un proyecto<br>de la caja →",
    "projects.count.suffix": "PROYECTOS",
    "projects.link.pending": "ENLACE PRÓXIMAMENTE",
    "projects.link.view": "VER EL PROYECTO",
    "projects.data.label": "DETALLE DEL PROYECTO",
    "projects.filter.all": "TODOS",
    "certs.section.title": "MIS CERTIFICADOS",
    "certs.empty.hint": "Haz clic en un certificado<br>de la caja →",
    "certs.count.suffix": "CERTIFICADOS",
    "certs.data.label": "DETALLE",
    "certs.link.pending": "ENLACE PRÓXIMAMENTE",
    "certs.link.view": "VER EL CERTIFICADO",
    "cv.section.title": "CURRÍCULUM VITAE",
    "cv.intro": "Encuentra toda mi trayectoria, mis habilidades y mis datos de contacto en mi CV.",
    "cv.download.button": "DESCARGAR EL CV",
    "cv.item.formation.label": "FORMACIÓN",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "HABILIDADES",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "IDIOMAS",
    "cv.item.languages.value": "Inglés, alemán, bretón",
    "cv.item.passions.label": "PASIONES",
    "cv.item.passions.value": "Fútbol, música, diseño gráfico",
    "contact.section.title": "CONTACTO",
    "contact.label.email": "CORREO",
    "contact.label.location": "UBICACIÓN",
    "contact.value.location": "Nort-sur-Erdre, Francia",
  },

  de: {
    "nav.home": "START",
    "nav.profile": "PROFIL",
    "nav.pokedex": "KÖNNEN",
    "nav.education": "BILDUNG",
    "nav.experience": "ERFAHRUNG",
    "nav.internship": "PRAKTIKUM",
    "nav.projects": "PROJEKTE",
    "nav.certifications": "ZERTIFIKATE",
    "nav.cv": "CV",
    "nav.contact": "KONTAKT",
    "nav.menu": "MENÜ",
    "nav.close": "SCHLIESSEN",
    "status.home": "START",
    "status.profile": "PROFIL",
    "status.pokedex": "KÖNNEN",
    "status.education": "BILDUNG",
    "status.experience": "ERFAHRUNG",
    "status.internship": "PRAKTIKUM",
    "status.projects": "PROJEKTE",
    "status.certifications": "ZERTIFIKATE",
    "status.cv": "CV",
    "status.contact": "KONTAKT",
    "footer.tagline": "Portfolio von Lucas Debruyne — Pokémon-Smaragd-Design",
    "home.dialog.who": "LUCAS:",
    "home.intro": "BTS-SIO-SLAM-Student auf der Suche nach einer dualen Ausbildungsstelle in der Softwareentwicklung ab September 2027.",
    "home.trainercard.title": "ÜBERBLICK",
    "home.trainercard.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Suche duale Stelle ab September 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Musik",
    "home.badge.football": "Fußball",
    "home.quick.profile.label": "PROFIL",
    "home.quick.pokedex.label": "KÖNNEN",
    "home.quick.education.label": "BILDUNG",
    "home.quick.projects.label": "PROJEKTE",
    "home.quick.cv.label": "CV",
    "home.quick.contact.label": "KONTAKT",
    "home.quick.certs.label": "ZERTIFIKATE",
    "home.quick.profile.desc": "Wer ich bin, kurz gesagt",
    "home.quick.pokedex.desc": "Fähigkeiten & Sprachen",
    "home.quick.education.desc": "Mein Bildungsweg",
    "home.quick.projects.desc": "Meine technischen Arbeiten",
    "home.quick.certs.desc": "Alle meine Zertifikate",
    "home.quick.cv.desc": "PDF herunterladen",
    "home.quick.contact.desc": "Meine Kontaktdaten",
    "about.section.title": "ÜBER MICH",
    "about.dialog.who": "ÜBER MICH:",
    "about.intro": "Student im 1. Jahr des BTS SIO, Fachrichtung SLAM (Softwarelösungen und Geschäftsanwendungen), am Lycée Carcouet in Nantes. Ich suche ab September 2027 eine duale Ausbildungsstelle in der Softwareentwicklung.",
    "about.badge.foot": "FUSSBALL",
    "about.badge.code": "CODE",
    "about.badge.music": "MUSIK",
    "about.badge.design": "GRAFIK",
    "skills.title.tech": "TECHNISCHES KÖNNEN",
    "skills.title.languages": "SPRACHEN",
    "education.section.title": "ROUTE — BILDUNG",
    "education.bts.date": "SEPT. 2025 — JUNI 2027",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>Entwicklung von Web- und Mobilanwendungen (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>Entwurf und Pflege von Datenbanken (MySQL, SQL Server)</li>
        <li>Analyse der Nutzeranforderungen und technische Dokumentation</li>
        <li>Einarbeitung in das Web-Framework Bootstrap</li>
        <li>Einrichtung, Test und Bereitstellung von Geschäftsanwendungen</li>
        <li>Projekte: Unity-Spiel, Würfelspiel Craps in C#, Website zur Verwaltung eines Radrennens (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "SEPT. 2022 — JULI 2025",
    "education.bac.title": "Französisches allgemeines Abitur — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>Solide Grundlagen in Algorithmik und Programmierung (vor allem Python)</li>
        <li>Programmentwurf: Funktionen, Datenstrukturen, Rekursion</li>
        <li>Verständnis von IT-Architekturen (Netzwerke, Systeme, Datenbanken)</li>
        <li>Mathematisches und logisches Denken, Statistik und Modellierung</li>
        <li>Projekte: Routenoptimierer für die Pariser Metro (Dijkstra-Algorithmus), Spiel im Stil von „Football Manager“ in Python, FIFA-Ultimate-Team-Kartengenerator (HTML/JS)</li>
      `,
    "experience.section.title": "EHRENAMT",
    "experience.naohed.date": "JANUAR 2025 — HEUTE",
    "experience.naohed.title": "Vorsitzender — Gründer, Nao'Hed (Nantes)",
    "experience.naohed.list": `
        <li>Entwicklung und Pflege der Webseiten des Vereins</li>
        <li>Erstellung von über 270 Grafiken und Beiträgen (Instagram, Twitter/X, Facebook)</li>
      `,
    "stage.company.title": "DIE FIRMA — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement ist das Unternehmen, in dem ich mein Praktikum absolviert habe.</p>
      <ul class="stage-facts">
        <li><b>Branche</b>: Verkauf von Netzwerk-Hardware</li>
        <li><b>Standorte</b>: 1 Niederlassung in Nantes (Treillières), 1 in Béziers</li>
        <li><b>Mitarbeiterzahl</b>: 2</li>
        <li><b>Projekt, an dem wir gearbeitet haben</b>:</li>
      </ul>
      `,
    "stage.work.title": "MEINE AUFGABEN",
    "stage.work.text": `
      <p>Während meines Praktikums habe ich am Backend gearbeitet (im Schema gelb markiert). Konkret habe ich die API-Aufrufe der Lieferanten vereinheitlicht, damit sie mit unserer API kompatibel sind, und die API-Aufrufe an die Lieferanten erstellt, um Informationen zu den Produkten abzurufen, die wir über sie vertreiben.</p>
      <p class="stage-techs"><b>Eingesetzte Technologien</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "Hier ein Foto einfügen",
    "experience.internship.date": "[Praktikumszeitraum]",
    "experience.internship.title": "Praktikant Backend-Entwicklung — IP Développement",
    "experience.internship.list": `
        <li>Vereinheitlichung der API-Aufrufe der Lieferanten für die Kompatibilität mit unserer API</li>
        <li>Erstellung der API-Aufrufe an die Lieferanten, um Informationen zu den verkauften Produkten abzurufen</li>
        <li>Technologien: Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "Details zum Praktikum →",
    "projects.hero.title": "PROJEKTE",
    "projects.section.title": "IT-PROJEKTE",
    "projects.btn.party": "KÖNNEN",
    "projects.btn.close": "ZURÜCK",
    "projects.empty.hint": "Klicke auf ein Projekt<br>in der Box →",
    "projects.count.suffix": "PROJEKTE",
    "projects.link.pending": "LINK FOLGT",
    "projects.link.view": "PROJEKT ANSEHEN",
    "projects.data.label": "PROJEKTDETAILS",
    "projects.filter.all": "ALLE",
    "certs.section.title": "MEINE ZERTIFIKATE",
    "certs.empty.hint": "Klicke auf ein Zertifikat<br>in der Box →",
    "certs.count.suffix": "ZERTIFIKATE",
    "certs.data.label": "DETAILS",
    "certs.link.pending": "LINK FOLGT",
    "certs.link.view": "ZERTIFIKAT ANSEHEN",
    "cv.section.title": "LEBENSLAUF",
    "cv.intro": "Meinen vollständigen Werdegang, meine Fähigkeiten und Kontaktdaten findest du in meinem Lebenslauf.",
    "cv.download.button": "CV LADEN",
    "cv.item.formation.label": "BILDUNG",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "KÖNNEN",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "SPRACHEN",
    "cv.item.languages.value": "Englisch, Deutsch, Bretonisch",
    "cv.item.passions.label": "HOBBYS",
    "cv.item.passions.value": "Fußball, Musik, Grafikdesign",
    "contact.section.title": "KONTAKT",
    "contact.label.email": "E-MAIL",
    "contact.label.location": "STANDORT",
    "contact.value.location": "Nort-sur-Erdre, Frankreich",
  },

  pt: {
    "nav.home": "INÍCIO",
    "nav.profile": "PERFIL",
    "nav.pokedex": "COMPETÊNCIAS",
    "nav.education": "FORMAÇÃO",
    "nav.experience": "EXPERIÊNCIA",
    "nav.internship": "ESTÁGIO",
    "nav.projects": "PROJETOS",
    "nav.certifications": "CERTIFICADOS",
    "nav.cv": "CV",
    "nav.contact": "CONTATO",
    "nav.menu": "MENU",
    "nav.close": "FECHAR",
    "status.home": "INÍCIO",
    "status.profile": "PERFIL",
    "status.pokedex": "COMPETÊNCIAS",
    "status.education": "FORMAÇÃO",
    "status.experience": "EXPERIÊNCIA",
    "status.internship": "ESTÁGIO",
    "status.projects": "PROJETOS",
    "status.certifications": "CERTIFICADOS",
    "status.cv": "CV",
    "status.contact": "CONTATO",
    "footer.tagline": "Portfólio de Lucas Debruyne — tema Pokémon Esmeralda",
    "home.dialog.who": "LUCAS:",
    "home.intro": "Estudante de BTS SIO SLAM, à procura de uma formação em alternância em desenvolvimento de software a partir de setembro de 2027.",
    "home.trainercard.title": "RESUMO",
    "home.trainercard.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Procuro alternância a partir de setembro de 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Música",
    "home.badge.football": "Futebol",
    "home.quick.profile.label": "PERFIL",
    "home.quick.pokedex.label": "COMPETÊNCIAS",
    "home.quick.education.label": "FORMAÇÃO",
    "home.quick.projects.label": "PROJETOS",
    "home.quick.cv.label": "CV",
    "home.quick.contact.label": "CONTATO",
    "home.quick.certs.label": "CERTIFICADOS",
    "home.quick.profile.desc": "Quem sou, em resumo",
    "home.quick.pokedex.desc": "Competências e idiomas",
    "home.quick.education.desc": "O meu percurso escolar",
    "home.quick.projects.desc": "Os meus trabalhos técnicos",
    "home.quick.certs.desc": "Todos os meus certificados",
    "home.quick.cv.desc": "Baixar o PDF",
    "home.quick.contact.desc": "Os meus contatos",
    "about.section.title": "SOBRE MIM",
    "about.dialog.who": "SOBRE MIM:",
    "about.intro": "Estudante do 1.º ano do BTS SIO, especialidade SLAM (Soluções de Software e Aplicações Empresariais), no Lycée Carcouet, em Nantes. Procuro uma formação em alternância em desenvolvimento de software a partir de setembro de 2027.",
    "about.badge.foot": "FUTEBOL",
    "about.badge.code": "CÓDIGO",
    "about.badge.music": "MÚSICA",
    "about.badge.design": "DESIGN",
    "skills.title.tech": "COMPETÊNCIAS TÉCNICAS",
    "skills.title.languages": "IDIOMAS",
    "education.section.title": "PERCURSO — EDUCAÇÃO",
    "education.bts.date": "SET. 2025 — JUNHO 2027",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>Desenvolvimento de aplicações web e móveis (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>Concepção e manutenção de bases de dados (MySQL, SQL Server)</li>
        <li>Análise das necessidades dos utilizadores e redação de documentos técnicos</li>
        <li>Aprendizagem do framework web Bootstrap</li>
        <li>Implementação, teste e implantação de aplicações empresariais</li>
        <li>Projetos: jogo em Unity, jogo de dados Craps em C#, site de gestão de uma corrida de ciclismo (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "SET. 2022 — JULHO 2025",
    "education.bac.title": "Bac geral francês — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>Bases sólidas em algoritmia e programação (principalmente Python)</li>
        <li>Concepção de programas: funções, estruturas de dados, recursividade</li>
        <li>Compreensão das arquiteturas informáticas (redes, sistemas, bases de dados)</li>
        <li>Raciocínio matemático, lógica, estatística e modelação</li>
        <li>Projetos: otimizador de trajetos no metrô de Paris (algoritmo de Dijkstra), jogo tipo «Football Manager» em Python, gerador de cartas FIFA Ultimate Team (HTML/JS)</li>
      `,
    "experience.section.title": "VOLUNTARIADO",
    "experience.naohed.date": "JANEIRO 2025 — ATUALMENTE",
    "experience.naohed.title": "Presidente — Fundador, Nao'Hed (Nantes)",
    "experience.naohed.list": `
        <li>Desenvolvimento e manutenção das páginas web da associação</li>
        <li>Criação de mais de 270 artes e publicações (Instagram, Twitter/X, Facebook)</li>
      `,
    "stage.company.title": "A EMPRESA — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement é a empresa onde fiz o meu estágio.</p>
      <ul class="stage-facts">
        <li><b>Setor</b>: Venda de equipamento informático de rede</li>
        <li><b>Localização</b>: 1 agência em Nantes (Treillières), 1 agência em Béziers</li>
        <li><b>Número de funcionários</b>: 2</li>
        <li><b>Projeto em que trabalhamos</b>:</li>
      </ul>
      `,
    "stage.work.title": "O QUE FIZ",
    "stage.work.text": `
      <p>Durante o estágio, trabalhei na parte Backend (a que está a amarelo no esquema). Concretamente, normalizei as chamadas API dos fornecedores para as tornar compatíveis com a nossa API e construí as chamadas API aos fornecedores para extrair as informações dos produtos que vendemos através deles.</p>
      <p class="stage-techs"><b>Tecnologias utilizadas</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "Adicione uma foto aqui",
    "experience.internship.date": "[Datas do estágio]",
    "experience.internship.title": "Estagiário de Desenvolvimento Backend — IP Développement",
    "experience.internship.list": `
        <li>Normalização das chamadas API dos fornecedores para as tornar compatíveis com a nossa API</li>
        <li>Construção das chamadas API aos fornecedores para extrair informações dos produtos vendidos</li>
        <li>Tecnologias: Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "Ver detalhes do estágio →",
    "projects.hero.title": "PROJETOS",
    "projects.section.title": "PROJETOS DE INFORMÁTICA",
    "projects.btn.party": "COMPETÊNCIAS",
    "projects.btn.close": "VOLTAR",
    "projects.empty.hint": "Clique num projeto<br>na caixa →",
    "projects.count.suffix": "PROJETOS",
    "projects.link.pending": "LINK EM BREVE",
    "projects.link.view": "VER O PROJETO",
    "projects.data.label": "DETALHES DO PROJETO",
    "projects.filter.all": "TODOS",
    "certs.section.title": "MEUS CERTIFICADOS",
    "certs.empty.hint": "Clique num certificado<br>na caixa →",
    "certs.count.suffix": "CERTIFICADOS",
    "certs.data.label": "DETALHES",
    "certs.link.pending": "LINK EM BREVE",
    "certs.link.view": "VER O CERTIFICADO",
    "cv.section.title": "CURRICULUM VITAE",
    "cv.intro": "Encontre todo o meu percurso, competências e contatos no meu CV.",
    "cv.download.button": "BAIXAR O CV",
    "cv.item.formation.label": "FORMAÇÃO",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "COMPETÊNCIAS",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "IDIOMAS",
    "cv.item.languages.value": "Inglês, alemão, bretão",
    "cv.item.passions.label": "PAIXÕES",
    "cv.item.passions.value": "Futebol, música, design gráfico",
    "contact.section.title": "CONTATO",
    "contact.label.email": "E-MAIL",
    "contact.label.location": "LOCALIZAÇÃO",
    "contact.value.location": "Nort-sur-Erdre, França",
  },

  it: {
    "nav.home": "HOME",
    "nav.profile": "PROFILO",
    "nav.pokedex": "COMPETENZE",
    "nav.education": "FORMAZIONE",
    "nav.experience": "ESPERIENZA",
    "nav.internship": "STAGE",
    "nav.projects": "PROGETTI",
    "nav.certifications": "ATTESTATI",
    "nav.cv": "CV",
    "nav.contact": "CONTATTI",
    "nav.menu": "MENU",
    "nav.close": "CHIUDI",
    "status.home": "HOME",
    "status.profile": "PROFILO",
    "status.pokedex": "COMPETENZE",
    "status.education": "FORMAZIONE",
    "status.experience": "ESPERIENZA",
    "status.internship": "STAGE",
    "status.projects": "PROGETTI",
    "status.certifications": "ATTESTATI",
    "status.cv": "CV",
    "status.contact": "CONTATTI",
    "footer.tagline": "Portfolio di Lucas Debruyne — tema Pokémon Smeraldo",
    "home.dialog.who": "LUCAS:",
    "home.intro": "Studente di BTS SIO SLAM, cerco un percorso in alternanza scuola-lavoro nello sviluppo software da settembre 2027.",
    "home.trainercard.title": "PANORAMICA",
    "home.trainercard.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Cerco un’alternanza da settembre 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Musica",
    "home.badge.football": "Calcio",
    "home.quick.profile.label": "PROFILO",
    "home.quick.pokedex.label": "COMPETENZE",
    "home.quick.education.label": "FORMAZIONE",
    "home.quick.projects.label": "PROGETTI",
    "home.quick.cv.label": "CV",
    "home.quick.contact.label": "CONTATTI",
    "home.quick.certs.label": "ATTESTATI",
    "home.quick.profile.desc": "Chi sono, in breve",
    "home.quick.pokedex.desc": "Competenze e lingue",
    "home.quick.education.desc": "Il mio percorso di studi",
    "home.quick.projects.desc": "I miei lavori tecnici",
    "home.quick.certs.desc": "Tutti i miei attestati",
    "home.quick.cv.desc": "Scarica il PDF",
    "home.quick.contact.desc": "I miei recapiti",
    "about.section.title": "CHI SONO",
    "about.dialog.who": "CHI SONO:",
    "about.intro": "Studente del 1º anno di BTS SIO, indirizzo SLAM (Soluzioni Software e Applicazioni Aziendali), al Lycée Carcouet di Nantes. Cerco un percorso in alternanza nello sviluppo software a partire da settembre 2027.",
    "about.badge.foot": "CALCIO",
    "about.badge.code": "CODICE",
    "about.badge.music": "MUSICA",
    "about.badge.design": "GRAFICA",
    "skills.title.tech": "COMPETENZE TECNICHE",
    "skills.title.languages": "LINGUE",
    "education.section.title": "PERCORSO — ISTRUZIONE",
    "education.bts.date": "SETT. 2025 — GIUGNO 2027",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>Sviluppo di applicazioni web e mobili (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>Progettazione e manutenzione di basi di dati (MySQL, SQL Server)</li>
        <li>Analisi delle esigenze degli utenti e redazione di documenti tecnici</li>
        <li>Studio del framework web Bootstrap</li>
        <li>Realizzazione, test e distribuzione di applicazioni aziendali</li>
        <li>Progetti: gioco in Unity, gioco di dadi Craps in C#, sito per la gestione di una corsa ciclistica (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "SETT. 2022 — LUGLIO 2025",
    "education.bac.title": "Maturità generale francese — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>Solide basi di algoritmica e programmazione (principalmente Python)</li>
        <li>Progettazione di programmi: funzioni, strutture dati, ricorsione</li>
        <li>Comprensione delle architetture informatiche (reti, sistemi, basi di dati)</li>
        <li>Ragionamento matematico, logica, statistica e modellizzazione</li>
        <li>Progetti: ottimizzatore di percorsi nella metro di Parigi (algoritmo di Dijkstra), gioco tipo «Football Manager» in Python, generatore di carte FIFA Ultimate Team (HTML/JS)</li>
      `,
    "experience.section.title": "VOLONTARIATO",
    "experience.naohed.date": "GENNAIO 2025 — OGGI",
    "experience.naohed.title": "Presidente — Fondatore, Nao'Hed (Nantes)",
    "experience.naohed.list": `
        <li>Sviluppo e manutenzione delle pagine web dell’associazione</li>
        <li>Creazione di oltre 270 grafiche e pubblicazioni (Instagram, Twitter/X, Facebook)</li>
      `,
    "stage.company.title": "L’AZIENDA — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement è l’azienda in cui ho svolto il mio stage.</p>
      <ul class="stage-facts">
        <li><b>Settore</b>: Vendita di apparecchiature informatiche di rete</li>
        <li><b>Sede</b>: 1 filiale a Nantes (Treillières), 1 filiale a Béziers</li>
        <li><b>Numero di dipendenti</b>: 2</li>
        <li><b>Progetto su cui abbiamo lavorato</b>:</li>
      </ul>
      `,
    "stage.work.title": "COSA HO FATTO",
    "stage.work.text": `
      <p>Durante lo stage ho lavorato sulla parte Backend (quella in giallo nello schema). In concreto, ho normalizzato le chiamate API dei fornitori per renderle compatibili con la nostra API e ho costruito le chiamate API verso i fornitori per estrarre le informazioni sui prodotti che vendiamo tramite loro.</p>
      <p class="stage-techs"><b>Tecnologie utilizzate</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "Aggiungi qui una foto",
    "experience.internship.date": "[Date dello stage]",
    "experience.internship.title": "Stagista Sviluppatore Backend — IP Développement",
    "experience.internship.list": `
        <li>Normalizzazione delle chiamate API dei fornitori per renderle compatibili con la nostra API</li>
        <li>Creazione delle chiamate API verso i fornitori per estrarre le informazioni sui prodotti venduti</li>
        <li>Tecnologie: Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "Vedi i dettagli dello stage →",
    "projects.hero.title": "PROGETTI",
    "projects.section.title": "PROGETTI INFORMATICI",
    "projects.btn.party": "COMPETENZE",
    "projects.btn.close": "INDIETRO",
    "projects.empty.hint": "Clicca su un progetto<br>nel box →",
    "projects.count.suffix": "PROGETTI",
    "projects.link.pending": "LINK IN ARRIVO",
    "projects.link.view": "VEDI IL PROGETTO",
    "projects.data.label": "DETTAGLI PROGETTO",
    "projects.filter.all": "TUTTI",
    "certs.section.title": "I MIEI ATTESTATI",
    "certs.empty.hint": "Clicca su un attestato<br>nel box →",
    "certs.count.suffix": "ATTESTATI",
    "certs.data.label": "DETTAGLI",
    "certs.link.pending": "LINK IN ARRIVO",
    "certs.link.view": "VEDI L’ATTESTATO",
    "cv.section.title": "CURRICULUM VITAE",
    "cv.intro": "Trovi tutto il mio percorso, le competenze e i recapiti nel mio CV.",
    "cv.download.button": "SCARICA IL CV",
    "cv.item.formation.label": "FORMAZIONE",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "COMPETENZE",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "LINGUE",
    "cv.item.languages.value": "Inglese, tedesco, bretone",
    "cv.item.passions.label": "PASSIONI",
    "cv.item.passions.value": "Calcio, musica, grafica",
    "contact.section.title": "CONTATTI",
    "contact.label.email": "E-MAIL",
    "contact.label.location": "POSIZIONE",
    "contact.value.location": "Nort-sur-Erdre, Francia",
  },

  nl: {
    "nav.home": "HOME",
    "nav.profile": "PROFIEL",
    "nav.pokedex": "VAARDIGHEDEN",
    "nav.education": "OPLEIDING",
    "nav.experience": "ERVARING",
    "nav.internship": "STAGE",
    "nav.projects": "PROJECTEN",
    "nav.certifications": "CERTIFICATEN",
    "nav.cv": "CV",
    "nav.contact": "CONTACT",
    "nav.menu": "MENU",
    "nav.close": "SLUITEN",
    "status.home": "HOME",
    "status.profile": "PROFIEL",
    "status.pokedex": "VAARDIGHEDEN",
    "status.education": "OPLEIDING",
    "status.experience": "ERVARING",
    "status.internship": "STAGE",
    "status.projects": "PROJECTEN",
    "status.certifications": "CERTIFICATEN",
    "status.cv": "CV",
    "status.contact": "CONTACT",
    "footer.tagline": "Portfolio van Lucas Debruyne — Pokémon Emerald-thema",
    "home.dialog.who": "LUCAS:",
    "home.intro": "Student BTS SIO SLAM, op zoek naar een duale leerwerkplek in softwareontwikkeling vanaf september 2027.",
    "home.trainercard.title": "OVERZICHT",
    "home.trainercard.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Zoekt een leerwerkplek vanaf september 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Muziek",
    "home.badge.football": "Voetbal",
    "home.quick.profile.label": "PROFIEL",
    "home.quick.pokedex.label": "VAARDIGHEDEN",
    "home.quick.education.label": "OPLEIDING",
    "home.quick.projects.label": "PROJECTEN",
    "home.quick.cv.label": "CV",
    "home.quick.contact.label": "CONTACT",
    "home.quick.certs.label": "CERTIFICATEN",
    "home.quick.profile.desc": "Wie ik ben, in het kort",
    "home.quick.pokedex.desc": "Vaardigheden & talen",
    "home.quick.education.desc": "Mijn schoolloopbaan",
    "home.quick.projects.desc": "Mijn technische werk",
    "home.quick.certs.desc": "Al mijn certificaten",
    "home.quick.cv.desc": "Download de PDF",
    "home.quick.contact.desc": "Mijn contactgegevens",
    "about.section.title": "OVER MIJ",
    "about.dialog.who": "OVER MIJ:",
    "about.intro": "1e-jaarsstudent BTS SIO, richting SLAM (softwareoplossingen en bedrijfsapplicaties), aan het Lycée Carcouet in Nantes. Ik zoek vanaf september 2027 een duale leerwerkplek in softwareontwikkeling.",
    "about.badge.foot": "VOETBAL",
    "about.badge.code": "CODE",
    "about.badge.music": "MUZIEK",
    "about.badge.design": "DESIGN",
    "skills.title.tech": "TECHNISCHE SKILLS",
    "skills.title.languages": "TALEN",
    "education.section.title": "ROUTE — ONDERWIJS",
    "education.bts.date": "SEPT. 2025 — JUNI 2027",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>Ontwikkeling van web- en mobiele applicaties (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>Ontwerp en onderhoud van databases (MySQL, SQL Server)</li>
        <li>Analyse van gebruikersbehoeften en opstellen van technische documentatie</li>
        <li>Kennismaking met het webframework Bootstrap</li>
        <li>Opzetten, testen en uitrollen van bedrijfsapplicaties</li>
        <li>Projecten: Unity-game, dobbelspel Craps in C#, website voor het beheer van een wielerwedstrijd (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "SEPT. 2022 — JULI 2025",
    "education.bac.title": "Frans algemeen baccalaureaat — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>Stevige basis in algoritmiek en programmeren (vooral Python)</li>
        <li>Programmaontwerp: functies, datastructuren, recursie</li>
        <li>Inzicht in computerarchitecturen (netwerken, systemen, databases)</li>
        <li>Wiskundig en logisch redeneren, statistiek en modelleren</li>
        <li>Projecten: routeoptimalisatie voor de metro van Parijs (algoritme van Dijkstra), spel in de stijl van ‘Football Manager’ in Python, FIFA Ultimate Team-kaartgenerator (HTML/JS)</li>
      `,
    "experience.section.title": "VRIJWILLIGERSWERK",
    "experience.naohed.date": "JANUARI 2025 — HEDEN",
    "experience.naohed.title": "Voorzitter — Oprichter, Nao'Hed (Nantes)",
    "experience.naohed.list": `
        <li>Ontwikkeling en onderhoud van de webpagina’s van de vereniging</li>
        <li>Meer dan 270 visuals en posts gemaakt (Instagram, Twitter/X, Facebook)</li>
      `,
    "stage.company.title": "HET BEDRIJF — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement is het bedrijf waar ik stage heb gelopen.</p>
      <ul class="stage-facts">
        <li><b>Sector</b>: Verkoop van IT-netwerkapparatuur</li>
        <li><b>Locatie</b>: 1 vestiging in Nantes (Treillières), 1 in Béziers</li>
        <li><b>Aantal werknemers</b>: 2</li>
        <li><b>Project waaraan we werkten</b>:</li>
      </ul>
      `,
    "stage.work.title": "WAT IK DEED",
    "stage.work.text": `
      <p>Tijdens mijn stage werkte ik aan de backend (het gele deel in het schema). Concreet heb ik de API-aanroepen van de leveranciers genormaliseerd zodat ze compatibel zijn met onze API, en de API-aanroepen naar de leveranciers gebouwd om informatie op te halen over de producten die we via hen verkopen.</p>
      <p class="stage-techs"><b>Gebruikte technologieën</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "Voeg hier een foto toe",
    "experience.internship.date": "[Stageperiode]",
    "experience.internship.title": "Stagiair backendontwikkelaar — IP Développement",
    "experience.internship.list": `
        <li>API-aanroepen van leveranciers genormaliseerd voor compatibiliteit met onze API</li>
        <li>API-aanroepen naar leveranciers gebouwd om informatie over de verkochte producten op te halen</li>
        <li>Technologieën: Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "Bekijk de stage in detail →",
    "projects.hero.title": "PROJECTEN",
    "projects.section.title": "IT-PROJECTEN",
    "projects.btn.party": "VAARDIGHEDEN",
    "projects.btn.close": "TERUG",
    "projects.empty.hint": "Klik op een project<br>in de box →",
    "projects.count.suffix": "PROJECTEN",
    "projects.link.pending": "LINK VOLGT",
    "projects.link.view": "BEKIJK PROJECT",
    "projects.data.label": "PROJECTDETAILS",
    "projects.filter.all": "ALLES",
    "certs.section.title": "MIJN CERTIFICATEN",
    "certs.empty.hint": "Klik op een certificaat<br>in de box →",
    "certs.count.suffix": "CERTIFICATEN",
    "certs.data.label": "DETAILS",
    "certs.link.pending": "LINK VOLGT",
    "certs.link.view": "BEKIJK CERTIFICAAT",
    "cv.section.title": "CURRICULUM VITAE",
    "cv.intro": "Mijn volledige achtergrond, vaardigheden en contactgegevens vind je in mijn cv.",
    "cv.download.button": "CV DOWNLOADEN",
    "cv.item.formation.label": "OPLEIDING",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "VAARDIGHEDEN",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "TALEN",
    "cv.item.languages.value": "Engels, Duits, Bretons",
    "cv.item.passions.label": "PASSIES",
    "cv.item.passions.value": "Voetbal, muziek, grafisch ontwerp",
    "contact.section.title": "CONTACT",
    "contact.label.email": "E-MAIL",
    "contact.label.location": "LOCATIE",
    "contact.value.location": "Nort-sur-Erdre, Frankrijk",
  },
};

// Ajoute ici tout code de langue supplémentaire présent dans TRANSLATIONS
const LANG_META = [
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "pt", label: "Português" },
  { code: "it", label: "Italiano" },
  { code: "nl", label: "Nederlands" },
];



/* =========================================================
   ICÔNES PIXEL (remplacent les emojis — tout est fait de carrés,
   rien n'est arrondi via CSS ; les silhouettes "rondes" comme le
   globe ou le badge sont dessinées en pixel-art, en escalier)
   ========================================================= */

const ICONS = {
  monitor: [ // code / développement
    ".########.",
    "#........#",
    "#........#",
    "#........#",
    "#........#",
    ".########.",
    "....##....",
    "...####...",
    "..######..",
  ],
  globe: [ // web
    "..######..",
    ".#......#.",
    "#...##...#",
    "#...##...#",
    "####..####",
    "####..####",
    "#...##...#",
    "#...##...#",
    ".#......#.",
    "..######..",
  ],
  cartridge: [ // Unity / jeux
    ".########.",
    "#........#",
    "#........#",
    "#........#",
    "#........#",
    "#........#",
    "#..####..#",
    "#..####..#",
    "#..####..#",
    "#........#",
    ".########.",
  ],
  music: [ // musique
    "....##..",
    "....##..",
    "....##..",
    "....##..",
    "..####..",
    ".######.",
    "##....#.",
    ".#####..",
  ],
  ball: [ // football / sport
    "..######..",
    ".########.",
    "##########",
    "##########",
    "##########",
    "##########",
    "##########",
    "##########",
    ".########.",
    "..######..",
  ],
  star: [ // badge / expérience
    "....#....",
    "....#....",
    "...###...",
    "..#####..",
    "#########",
    "..#####..",
    ".##...##.",
    "##.....##",
    "#.......#",
  ],
  gear: [ // compétences / outils
    "..#....#..",
    ".###..###.",
    "..######..",
    "###....###",
    "##..##..##",
    "##..##..##",
    "###....###",
    "..######..",
    ".###..###.",
    "..#....#..",
  ],
  envelope: [ // mail / contact
    "############",
    "#..........#",
    "#.#......#.#",
    "#..#....#..#",
    "#...#..#...#",
    "#....##....#",
    "#..........#",
    "############",
  ],
  pin: [ // localisation
    "..####..",
    ".######.",
    "########",
    "########",
    ".######.",
    "..####..",
    "...##...",
    "....#...",
  ],
  disk: [ // save
    "##########",
    "#........#",
    "#.######.#",
    "#.######.#",
    "#.######.#",
    "#........#",
    "#.####...#",
    "#.####...#",
    "#.####...#",
    "##########",
  ],
  bag: [ // sac / CV
    "...####...",
    "..#....#..",
    ".##....##.",
    "##########",
    "#........#",
    "#..####..#",
    "#..####..#",
    "#........#",
    "#........#",
    "#........#",
    "##########",
  ],
  gradcap: [ // formation
    "....####....",
    "...######...",
    "..########..",
    "############",
    "......##....",
    "......##....",
    "....#....#..",
  ],
  box: [ // projets
    "##########",
    "#.#....#.#",
    "#..#..#..#",
    "#...##...#",
    "##########",
    "#........#",
    "#........#",
    "#........#",
    "##########",
  ],
  person: [ // profil
    "..####..",
    ".######.",
    ".######.",
    "..####..",
    "........",
    ".######.",
    "########",
    "########",
    "########",
    "#..##..#",
  ],
  flag: [ // parcours
    "#.......",
    "#####...",
    "#######.",
    "#####...",
    "#.......",
    "#.......",
    "#.......",
    "#.......",
  ],
  menu: [ // bouton menu (hamburger pixelisé)
    "##########",
    "##########",
    "..........",
    "##########",
    "##########",
    "..........",
    "##########",
    "##########",
  ],
  camera: [ // photo à ajouter
    "..####....",
    ".########.",
    "#..####..#",
    "#.######.#",
    "#.######.#",
    "#.######.#",
    "#........#",
    "##########",
  ],
};

function gridIcon(rows){
  const h = rows.length;
  const w = rows[0].length;
  let rects = '';
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++){
      if (row[x] === '#'){
        rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
      }
    }
  });
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" fill="currentColor">${rects}</svg>`;
}

function renderIcons(){
  document.querySelectorAll('[data-icon]').forEach(el => {
    const key = el.getAttribute('data-icon');
    if (ICONS[key]) el.innerHTML = gridIcon(ICONS[key]);
  });
}

/* =========================================================
   MOTEUR I18N
   ========================================================= */

// Repli en mémoire si le navigateur bloque localStorage (mode privé, cookies bloqués, aperçu sandboxé…)
let memoryLang = null;

// Langue passée dans l'adresse (ex. about.html?lang=en) : fonctionne même sans stockage navigateur
function langFromUrl(){
  try {
    const l = new URLSearchParams(location.search).get('lang');
    return l && TRANSLATIONS[l] ? l : null;
  } catch (e) { return null; }
}

// Priorité : choix fait sur cette page > ?lang= dans l'adresse > localStorage > français
function getLang(){
  let lang = memoryLang || langFromUrl();
  if (!lang) { try { lang = localStorage.getItem('site-lang'); } catch (e) {} }
  return (lang && TRANSLATIONS[lang]) ? lang : 'fr';
}

// Ajoute ?lang=xx à tous les liens internes (.html) pour garder la langue d'une page à l'autre
function decorateLinks(){
  const lang = getLang();
  document.querySelectorAll('a[href]').forEach(a => {
    if (!a.dataset.baseHref) {
      const href = a.getAttribute('href');
      if (!/^(?![a-z][a-z0-9+.-]*:|#)[^?#]*\.html$/i.test(href)) return;
      a.dataset.baseHref = href;
    }
    a.setAttribute('href', a.dataset.baseHref + '?lang=' + lang);
  });
}

function setLangStorage(lang){
  memoryLang = lang;
  try { localStorage.setItem('site-lang', lang); } catch (e) {}
}

function t(key){
  const lang = getLang();
  const val = TRANSLATIONS[lang] && TRANSLATIONS[lang][key];
  if (val !== undefined) return val;
  return (TRANSLATIONS.fr && TRANSLATIONS.fr[key]) || '';
}

function applyTranslations(){
  const lang = getLang();
  document.documentElement.setAttribute('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const val = t(key);
    if (val) el.innerHTML = val;
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    const val = t(key);
    if (val) el.setAttribute('title', val);
  });

  const titleKey = document.querySelector('title')?.getAttribute('data-i18n');
  if (titleKey) document.title = t(titleKey);

  updateLangSwitcherUI();
  decorateLinks();
}

// Drapeaux en pixel-art (grille 12 x 8) : [x, y, largeur, hauteur, couleur]
const FLAGS = {
  fr: [[0,0,4,8,'#2b4c9b'],[4,0,4,8,'#f6f3e6'],[8,0,4,8,'#d64545']],
  en: [[0,0,12,8,'#2b4c9b'],[0,0,2,1,'#f6f3e6'],[2,1,2,1,'#f6f3e6'],[10,0,2,1,'#f6f3e6'],[8,1,2,1,'#f6f3e6'],[0,7,2,1,'#f6f3e6'],[2,6,2,1,'#f6f3e6'],[10,7,2,1,'#f6f3e6'],[8,6,2,1,'#f6f3e6'],[4,0,4,8,'#f6f3e6'],[0,2,12,4,'#f6f3e6'],[5,0,2,8,'#d64545'],[0,3,12,2,'#d64545']],
  es: [[0,0,12,8,'#c8372d'],[0,2,12,4,'#f0c23c'],[2,3,2,2,'#c8372d']],
  de: [[0,0,12,3,'#222222'],[0,3,12,2,'#d64545'],[0,5,12,3,'#f0c23c']],
  pt: [[0,0,12,8,'#2f7d46'],[5,1,2,1,'#f0c23c'],[3,2,6,1,'#f0c23c'],[1,3,10,2,'#f0c23c'],[3,5,6,1,'#f0c23c'],[5,6,2,1,'#f0c23c'],[5,2,2,4,'#2b4c9b'],[4,3,4,2,'#2b4c9b']], // drapeau du Brésil
  it: [[0,0,4,8,'#3d9a56'],[4,0,4,8,'#f6f3e6'],[8,0,4,8,'#d64545']],
  nl: [[0,0,12,3,'#b83a3a'],[0,3,12,2,'#f6f3e6'],[0,5,12,3,'#2b4c9b']],
};

function flagSVG(code){
  const rects = (FLAGS[code] || []).map(([x, y, w, h, c]) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`).join('');
  return `<svg viewBox="0 0 12 8" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}

// Le menu est construit à partir de LANG_META : rien à modifier dans les fichiers HTML
function buildLangMenu(){
  const menu = document.getElementById('lang-menu');
  if (!menu) return;
  menu.innerHTML = '<li class="lang-menu-title" aria-hidden="true">LANGUAGE</li>' +
    LANG_META.map(l => `
      <li><button type="button" data-lang="${l.code}" lang="${l.code}">
        <span class="flag">${flagSVG(l.code)}</span>
        <span class="lang-name">${l.label}</span>
        <span class="lang-code" aria-hidden="true">${l.code.toUpperCase()}</span>
      </button></li>`).join('');
}

function updateLangSwitcherUI(){
  const lang = getLang();
  document.querySelectorAll('#lang-current').forEach(el => {
    el.textContent = lang.toUpperCase();
  });
  document.querySelectorAll('.lang-menu button').forEach(b => {
    const on = b.getAttribute('data-lang') === lang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
}

function openLangMenu(){
  const menu = document.getElementById('lang-menu');
  const btn = document.getElementById('lang-btn');
  if (!menu) return;
  menu.removeAttribute('hidden');
  if (btn) btn.setAttribute('aria-expanded', 'true');
}

function closeLangMenu(){
  const menu = document.getElementById('lang-menu');
  const btn = document.getElementById('lang-btn');
  if (!menu) return;
  menu.setAttribute('hidden', '');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function setLang(lang){
  if (!TRANSLATIONS[lang]) return;
  setLangStorage(lang);
  // Met à jour ?lang= dans l'adresse, sinon un rechargement reviendrait à l'ancienne langue
  try {
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) { url.searchParams.set('lang', lang); history.replaceState(null, '', url); }
  } catch (e) {}
  applyTranslations();
  renderSkills();
  renderProjects();
  restartHomeIntro();
  closeLangMenu();
}

function initLangSwitcher(){
  const btn = document.getElementById('lang-btn');
  const menu = document.getElementById('lang-menu');
  if (!btn || !menu) return;
  buildLangMenu();
  updateLangSwitcherUI();
  const options = () => Array.from(menu.querySelectorAll('button[data-lang]'));

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (menu.hasAttribute('hidden')) {
      const gameMenu = document.getElementById('ingame-menu');
      if (gameMenu) gameMenu.setAttribute('hidden', '');
      document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'false');
      openLangMenu();
      (menu.querySelector('button.active') || options()[0])?.focus();
    } else closeLangMenu();
  });

  // Flèches haut/bas, comme dans le menu principal
  menu.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const list = options();
    const step = e.key === 'ArrowDown' ? 1 : -1;
    list[(list.indexOf(document.activeElement) + step + list.length) % list.length].focus();
  });

  menu.querySelectorAll('button[data-lang]').forEach(b => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      setLang(b.getAttribute('data-lang'));
      btn.focus();
    });
  });

  document.addEventListener('click', () => closeLangMenu());
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || menu.hasAttribute('hidden')) return;
    closeLangMenu();
    btn.focus();
  });
}

function restartHomeIntro(){
  const el = document.getElementById('typed-line');
  if (el) typeIntro('typed-line', t('home.intro'));
}

/* =========================================================
   MOTEUR — pas besoin d'y toucher
   ========================================================= */

let typeTimer = null;

function typeIntro(elId, text, speed = 22){
  const el = document.getElementById(elId);
  if (!el) return;
  clearTimeout(typeTimer);
  let i = 0;
  (function step(){
    if (i <= text.length){
      el.textContent = text.slice(0, i);
      i++;
      typeTimer = setTimeout(step, speed);
    }
  })();
}

function hpColor(level, max){
  const ratio = level / max;
  if (ratio > 0.6) return 'var(--hp-green)';
  if (ratio > 0.3) return 'var(--hp-yellow)';
  return 'var(--hp-red)';
}

function renderSkills(){
  const lang = getLang();
  const skillsList = document.getElementById('skills-list');
  if (skillsList){
    skillsList.innerHTML = '';
    SKILLS.forEach(s => {
      const row = document.createElement('div');
      row.className = 'stat-row';
      row.innerHTML = `
        <div class="stat-label"><span>${s.name}</span><span>${s.level}/5</span></div>
        <div class="hp-bar"><div class="hp-fill" style="width:${(s.level/5*100)}%;background:${hpColor(s.level,5)}"></div></div>
      `;
      skillsList.appendChild(row);
    });
  }
  const langList = document.getElementById('lang-list');
  if (langList){
    langList.innerHTML = '';
    (PROFILE_LANGUAGES[lang] || PROFILE_LANGUAGES.fr).forEach(l => {
      const card = document.createElement('div');
      card.className = 'lang-card';
      card.innerHTML = `<b>${l.name}</b>${l.level}`;
      langList.appendChild(card);
    });
  }
}

// Original, simple pixel-critter icon (not based on any existing character design)
function critterSVG(hue){
  const body = `hsl(${hue}, 55%, 60%)`;
  const dark = `hsl(${hue}, 55%, 35%)`;
  return `
  <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
    <rect x="4" y="10" width="2" height="2" fill="${dark}"/>
    <rect x="10" y="10" width="2" height="2" fill="${dark}"/>
    <rect x="5" y="4" width="6" height="7" fill="${body}"/>
    <rect x="4" y="5" width="1" height="4" fill="${body}"/>
    <rect x="11" y="5" width="1" height="4" fill="${body}"/>
    <rect x="4" y="2" width="2" height="3" fill="${dark}"/>
    <rect x="10" y="2" width="2" height="3" fill="${dark}"/>
    <rect x="6" y="7" width="1" height="1" fill="#20202a"/>
    <rect x="9" y="7" width="1" height="1" fill="#20202a"/>
  </svg>`;
}

// Médaille pixel pour les certifications (même principe que critterSVG)
function badgeSVG(hue){
  const body = `hsl(${hue}, 55%, 60%)`;
  const dark = `hsl(${hue}, 55%, 35%)`;
  const light = `hsl(${hue}, 70%, 88%)`;
  return `
  <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
    <rect x="4" y="12" width="3" height="3" fill="${dark}"/>
    <rect x="9" y="12" width="3" height="3" fill="${dark}"/>
    <rect x="5" y="1" width="6" height="11" fill="${dark}"/>
    <rect x="3" y="3" width="10" height="7" fill="${dark}"/>
    <rect x="4" y="2" width="8" height="9" fill="${dark}"/>
    <rect x="6" y="2" width="4" height="9" fill="${body}"/>
    <rect x="4" y="4" width="8" height="5" fill="${body}"/>
    <rect x="5" y="3" width="6" height="7" fill="${body}"/>
    <rect x="7" y="5" width="2" height="3" fill="${light}"/>
    <rect x="6" y="6" width="4" height="1" fill="${light}"/>
  </svg>`;
}

let activeProjectIndex = 0;
let activeTagFilter = 'all';

function renderProjects(){
  const lang = getLang();
  const isCerts = document.body.dataset.collection === 'certifications';
  const ITEMS = isCerts ? CERTIFICATIONS : PROJECTS;
  const K = isCerts ? 'certs' : 'projects';
  const iconSVG = isCerts ? badgeSVG : critterSVG;
  const boxGrid = document.getElementById('box-grid');
  const previewEl = document.getElementById('pc-preview');
  const detailsEl = document.getElementById('pc-details');
  const filtersEl = document.getElementById('pc-filters');
  if (!boxGrid || !previewEl || !detailsEl) return;

  boxGrid.innerHTML = '';
  previewEl.innerHTML = '';
  detailsEl.innerHTML = `<div class="empty">${t(K + '.empty.hint')}</div>`;

  // Build the unique tag list (in the current language) for the filter bar.
  const allTags = [];
  ITEMS.forEach(p => {
    const tags = (p[lang] || p.fr).tags;
    tags.forEach(tag => { if (!allTags.includes(tag)) allTags.push(tag); });
  });
  if (activeTagFilter !== 'all' && !allTags.includes(activeTagFilter)) activeTagFilter = 'all';

  if (filtersEl){
    filtersEl.innerHTML = '';
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'pc-filter-btn' + (activeTagFilter === 'all' ? ' active' : '');
    allBtn.textContent = t('projects.filter.all');
    allBtn.addEventListener('click', () => { activeTagFilter = 'all'; renderProjects(); });
    filtersEl.appendChild(allBtn);

    allTags.forEach(tag => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pc-filter-btn' + (activeTagFilter === tag ? ' active' : '');
      btn.textContent = tag;
      btn.addEventListener('click', () => { activeTagFilter = tag; renderProjects(); });
      filtersEl.appendChild(btn);
    });
  }

  const visibleIndices = ITEMS
    .map((p, i) => i)
    .filter(i => activeTagFilter === 'all' || (ITEMS[i][lang] || ITEMS[i].fr).tags.includes(activeTagFilter));

  const countEl = document.getElementById('box-count');
  if (countEl) countEl.textContent = visibleIndices.length + ' ' + t(K + '.count.suffix');

  function showProject(p, hue, idx){
    const loc = p[lang] || p.fr;
    previewEl.innerHTML = `
      <div class="proj-number">#${String(idx + 1).padStart(2, '0')}</div>
      <div class="proj-icon">${iconSVG(hue)}</div>
      <div class="proj-name">${loc.name}</div>
    `;
    detailsEl.innerHTML = `
      <h4>${t(K + '.data.label')}</h4>
      <div class="proj-desc">${loc.desc}</div>
      <div class="proj-tags">${loc.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
      <a class="proj-link" href="${p.link}"${(p.link.startsWith('http') || p.link.endsWith('.pdf')) ? ' target="_blank" rel="noopener"' : ''}>${p.link === '#' ? t(K + '.link.pending') : t(K + '.link.view')}</a>
    `;
    decorateLinks();
  }

  const slotByIndex = {};
  ITEMS.forEach((p, i) => {
    if (!visibleIndices.includes(i)) return;
    const hue = Math.round((360 / ITEMS.length) * i);
    const loc = p[lang] || p.fr;
    const slot = document.createElement('div');
    slot.className = 'box-slot';
    slot.innerHTML = iconSVG(hue);
    slot.title = loc.name;
    slot.addEventListener('click', () => {
      activeProjectIndex = i;
      document.querySelectorAll('.box-slot').forEach(s => s.classList.remove('active'));
      slot.classList.add('active');
      showProject(p, hue, i);
    });
    boxGrid.appendChild(slot);
    slotByIndex[i] = slot;
  });

  if (visibleIndices.length){
    const idx = visibleIndices.includes(activeProjectIndex) ? activeProjectIndex : visibleIndices[0];
    activeProjectIndex = idx;
    const hue = Math.round((360 / ITEMS.length) * idx);
    slotByIndex[idx].classList.add('active');
    showProject(ITEMS[idx], hue, idx);
  }
}

function initMenuToggle(){
  const btn = document.getElementById('menu-toggle');
  const menu = document.getElementById('ingame-menu');
  const closeBtn = document.getElementById('menu-close-btn');
  if (!btn || !menu) return;

  function items(){
    return Array.from(menu.querySelectorAll('a, button'));
  }

  function open(){
    menu.removeAttribute('hidden');
    btn.setAttribute('aria-expanded', 'true');
    const list = items();
    if (list.length) list[0].focus();
  }
  function close(){
    menu.setAttribute('hidden', '');
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLangMenu();
    if (menu.hasAttribute('hidden')) open();
    else close();
  });

  if (closeBtn) closeBtn.addEventListener('click', close);

  document.addEventListener('click', () => close());
  menu.addEventListener('click', (e) => e.stopPropagation());

  // Navigation façon "D-pad" : flèches haut/bas pour se déplacer dans le menu,
  // Entrée/Espace pour valider (comportement natif des <a>/<button> focus),
  // Échap pour fermer.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape'){
      close();
      return;
    }
    if (menu.hasAttribute('hidden')) return;

    const list = items();
    if (!list.length) return;
    const currentIndex = list.indexOf(document.activeElement);

    if (e.key === 'ArrowDown'){
      e.preventDefault();
      const next = list[(currentIndex + 1 + list.length) % list.length];
      next.focus();
    } else if (e.key === 'ArrowUp'){
      e.preventDefault();
      const prev = list[(currentIndex - 1 + list.length) % list.length];
      prev.focus();
    }
  });
}

// Lance fn quand le DOM est prêt — même si le script est chargé après DOMContentLoaded
function onReady(fn){
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
  else fn();
}

// Highlight current nav link based on filename
(function markActiveNav(){
  const path = location.pathname.split('/').pop() || 'index.html';
  onReady(() => {
    document.querySelectorAll('.ingame-menu a').forEach(a => {
      if (a.getAttribute('href') === path) a.classList.add('active');
    });
    const urlLang = langFromUrl();
    if (urlLang) setLangStorage(urlLang);
    // Chaque étape est isolée : si l'une échoue, les autres fonctionnent quand même
    [applyTranslations, renderSkills, renderProjects, renderIcons, initLangSwitcher, initMenuToggle, restartHomeIntro]
      .forEach(step => {
        try { step(); } catch (e) { console.error('[portfolio] ' + step.name + ' a échoué :', e); }
      });
  });
})();
