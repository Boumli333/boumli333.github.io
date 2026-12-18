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
    { name: "Alemão", level: "Intermediário" },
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
  zh: [
    { name: "英语", level: "高级" },
    { name: "德语", level: "中级" },
    { name: "布列塔尼语", level: "初级" },
  ],
  ja: [
    { name: "英語", level: "上級" },
    { name: "ドイツ語", level: "中級" },
    { name: "ブルトン語", level: "初級" },
  ],
  ru: [
    { name: "Английский", level: "Продвинутый" },
    { name: "Немецкий", level: "Средний" },
    { name: "Бретонский", level: "Начальный" },
  ],
  hi: [
    { name: "अंग्रेज़ी", level: "उन्नत" },
    { name: "जर्मन", level: "मध्यम" },
    { name: "ब्रेटन", level: "शुरुआती" },
  ],
  ko: [
    { name: "영어", level: "고급" },
    { name: "독일어", level: "중급" },
    { name: "브르타뉴어", level: "초급" },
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
    zh: { name: "实习 — IP Développement", desc: "介绍我的实习：IP Développement 公司以及我完成的任务。", tags: ["实习"] },
    ja: { name: "インターン — IP Développement", desc: "インターンの紹介：IP Développement社と担当した業務。", tags: ["インターン"] },
    ru: { name: "Стажировка — IP Développement", desc: "О моей стажировке: компания IP Développement и мои задачи.", tags: ["Стажировка"] },
    hi: { name: "इंटर्नशिप — IP Développement", desc: "मेरी इंटर्नशिप: IP Développement कंपनी और मेरे कार्य।", tags: ["इंटर्नशिप"] },
    ko: { name: "인턴십 — IP Développement", desc: "인턴십 소개: IP Développement 회사와 담당 업무.", tags: ["인턴십"] },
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
    zh: { name: "Dijkstra 地铁", desc: "基于 Dijkstra 算法的巴黎地铁路线优化器。", tags: ["Python", "算法"] },
    ja: { name: "ダイクストラ・メトロ", desc: "ダイクストラ法を使ったパリ地下鉄の経路最適化ツール。", tags: ["Python", "アルゴリズム"] },
    ru: { name: "Метро Дейкстры", desc: "Оптимизатор маршрутов парижского метро на алгоритме Дейкстры.", tags: ["Python", "Алгоритмы"] },
    hi: { name: "Dijkstra मेट्रो", desc: "Dijkstra एल्गोरिद्म पर आधारित पेरिस मेट्रो मार्ग ऑप्टिमाइज़र।", tags: ["Python", "एल्गोरिद्म"] },
    ko: { name: "다익스트라 메트로", desc: "다익스트라 알고리즘 기반 파리 지하철 경로 최적화 도구.", tags: ["Python", "알고리즘"] },
  },
  {
    link: "#",
    fr: { name: "Football Manager", desc: "Jeu de gestion de club de football inspiré de Football Manager.", tags: ["Python"] },
    en: { name: "Football Manager", desc: "A football club management game inspired by Football Manager.", tags: ["Python"] },
    es: { name: "Football Manager", desc: "Juego de gestión de un club de fútbol inspirado en Football Manager.", tags: ["Python"] },
    de: { name: "Football Manager", desc: "Fußball-Managerspiel, inspiriert von Football Manager.", tags: ["Python"] },
    pt: { name: "Football Manager", desc: "Jogo de gerenciamento de um clube de futebol inspirado em Football Manager.", tags: ["Python"] },
    it: { name: "Football Manager", desc: "Gioco gestionale di una squadra di calcio ispirato a Football Manager.", tags: ["Python"] },
    nl: { name: "Football Manager", desc: "Voetbalmanagementspel geïnspireerd op Football Manager.", tags: ["Python"] },
    zh: { name: "Football Manager", desc: "受 Football Manager 启发的足球俱乐部经营游戏。", tags: ["Python"] },
    ja: { name: "Football Manager", desc: "Football Managerに着想を得たサッカークラブ経営ゲーム。", tags: ["Python"] },
    ru: { name: "Football Manager", desc: "Игра-менеджер футбольного клуба в духе Football Manager.", tags: ["Python"] },
    hi: { name: "Football Manager", desc: "Football Manager से प्रेरित फ़ुटबॉल क्लब प्रबंधन गेम।", tags: ["Python"] },
    ko: { name: "Football Manager", desc: "Football Manager에서 영감을 받은 축구 클럽 경영 게임.", tags: ["Python"] },
  },
  {
    link: "#",
    fr: { name: "FUT Card Generator", desc: "Page web permettant de générer sa propre carte FIFA Ultimate Team.", tags: ["HTML", "JS"] },
    en: { name: "FUT Card Generator", desc: "A web page that generates your own FIFA Ultimate Team card.", tags: ["HTML", "JS"] },
    es: { name: "Generador de cartas FUT", desc: "Página web para generar tu propia carta de FIFA Ultimate Team.", tags: ["HTML", "JS"] },
    de: { name: "FUT-Kartengenerator", desc: "Webseite zum Erstellen der eigenen FIFA-Ultimate-Team-Karte.", tags: ["HTML", "JS"] },
    pt: { name: "Gerador de cartas FUT", desc: "Página web para gerar sua própria carta FIFA Ultimate Team.", tags: ["HTML", "JS"] },
    it: { name: "Generatore di carte FUT", desc: "Pagina web per creare la propria carta FIFA Ultimate Team.", tags: ["HTML", "JS"] },
    nl: { name: "FUT-kaartgenerator", desc: "Webpagina om je eigen FIFA Ultimate Team-kaart te maken.", tags: ["HTML", "JS"] },
    zh: { name: "FUT 卡片生成器", desc: "可生成个人 FIFA Ultimate Team 卡片的网页。", tags: ["HTML", "JS"] },
    ja: { name: "FUTカードジェネレーター", desc: "自分のFIFA Ultimate Teamカードを作れるWebページ。", tags: ["HTML", "JS"] },
    ru: { name: "Генератор карточек FUT", desc: "Веб-страница для создания своей карточки FIFA Ultimate Team.", tags: ["HTML", "JS"] },
    hi: { name: "FUT कार्ड जनरेटर", desc: "अपना FIFA Ultimate Team कार्ड बनाने वाला वेब पेज।", tags: ["HTML", "JS"] },
    ko: { name: "FUT 카드 생성기", desc: "나만의 FIFA Ultimate Team 카드를 만드는 웹페이지.", tags: ["HTML", "JS"] },
  },
  {
    link: "#",
    fr: { name: "Jeu du Craps", desc: "Implémentation du jeu de dés « Craps » avec gestion des mises.", tags: ["C#"] },
    en: { name: "Craps Game", desc: "Implementation of the dice game Craps, with bet management.", tags: ["C#"] },
    es: { name: "Juego de Craps", desc: "Implementación del juego de dados Craps con gestión de apuestas.", tags: ["C#"] },
    de: { name: "Craps-Spiel", desc: "Umsetzung des Würfelspiels Craps mit Verwaltung der Einsätze.", tags: ["C#"] },
    pt: { name: "Jogo de Craps", desc: "Implementação do jogo de dados Craps com gerenciamento de apostas.", tags: ["C#"] },
    it: { name: "Gioco del Craps", desc: "Implementazione del gioco di dadi Craps con gestione delle puntate.", tags: ["C#"] },
    nl: { name: "Craps-spel", desc: "Implementatie van het dobbelspel Craps met inzetbeheer.", tags: ["C#"] },
    zh: { name: "Craps 游戏", desc: "带下注管理的 Craps 骰子游戏实现。", tags: ["C#"] },
    ja: { name: "クラップス", desc: "賭け金管理を備えたダイスゲーム「クラップス」の実装。", tags: ["C#"] },
    ru: { name: "Игра «Крэпс»", desc: "Реализация игры в кости «Крэпс» с управлением ставками.", tags: ["C#"] },
    hi: { name: "Craps गेम", desc: "दाँव प्रबंधन के साथ Craps पासा खेल।", tags: ["C#"] },
    ko: { name: "크랩스 게임", desc: "베팅 관리 기능이 있는 크랩스 주사위 게임.", tags: ["C#"] },
  },
  {
    link: "#",
    fr: { name: "Gestion Course Cycliste", desc: "Site web de gestion d'une course de cyclisme (coureurs, étapes, classements).", tags: ["HTML", "PHP", "CSS"] },
    en: { name: "Cycling Race Manager", desc: "A website to manage a cycling race (riders, stages, standings).", tags: ["HTML", "PHP", "CSS"] },
    es: { name: "Gestión de carrera ciclista", desc: "Web para gestionar una carrera ciclista (corredores, etapas, clasificaciones).", tags: ["HTML", "PHP", "CSS"] },
    de: { name: "Radrennen-Verwaltung", desc: "Website zur Verwaltung eines Radrennens (Fahrer, Etappen, Wertungen).", tags: ["HTML", "PHP", "CSS"] },
    pt: { name: "Gerenciador de corrida ciclística", desc: "Site para gerenciar uma corrida de ciclismo (ciclistas, etapas, classificações).", tags: ["HTML", "PHP", "CSS"] },
    it: { name: "Gestione corsa ciclistica", desc: "Sito per gestire una corsa ciclistica (corridori, tappe, classifiche).", tags: ["HTML", "PHP", "CSS"] },
    nl: { name: "Beheer wielerwedstrijd", desc: "Website om een wielerwedstrijd te beheren (renners, etappes, klassementen).", tags: ["HTML", "PHP", "CSS"] },
    zh: { name: "自行车赛管理", desc: "管理自行车比赛的网站（车手、赛段、排名）。", tags: ["HTML", "PHP", "CSS"] },
    ja: { name: "自転車レース管理", desc: "自転車レースを管理するサイト（選手、ステージ、順位）。", tags: ["HTML", "PHP", "CSS"] },
    ru: { name: "Управление велогонкой", desc: "Сайт для управления велогонкой (гонщики, этапы, результаты).", tags: ["HTML", "PHP", "CSS"] },
    hi: { name: "साइकिल रेस प्रबंधन", desc: "साइकिल रेस प्रबंधन वेबसाइट (सवार, चरण, रैंकिंग)।", tags: ["HTML", "PHP", "CSS"] },
    ko: { name: "사이클 대회 관리", desc: "사이클 대회 관리 웹사이트 (선수, 구간, 순위).", tags: ["HTML", "PHP", "CSS"] },
  },
  {
    link: "#",
    fr: { name: "Jeu Unity", desc: "Petit jeu développé sous Unity dans le cadre du BTS SIO.", tags: ["Unity", "C#"] },
    en: { name: "Unity Game", desc: "A small game built in Unity as part of the BTS SIO program.", tags: ["Unity", "C#"] },
    es: { name: "Juego Unity", desc: "Pequeño juego desarrollado en Unity durante el BTS SIO.", tags: ["Unity", "C#"] },
    de: { name: "Unity-Spiel", desc: "Kleines Spiel, im Rahmen des BTS SIO mit Unity entwickelt.", tags: ["Unity", "C#"] },
    pt: { name: "Jogo Unity", desc: "Pequeno jogo desenvolvido em Unity durante o BTS SIO.", tags: ["Unity", "C#"] },
    it: { name: "Gioco Unity", desc: "Piccolo gioco sviluppato in Unity nell’ambito del BTS SIO.", tags: ["Unity", "C#"] },
    nl: { name: "Unity-game", desc: "Kleine game, in Unity ontwikkeld tijdens de BTS SIO.", tags: ["Unity", "C#"] },
    zh: { name: "Unity 游戏", desc: "BTS SIO 学习期间用 Unity 开发的小游戏。", tags: ["Unity", "C#"] },
    ja: { name: "Unityゲーム", desc: "BTS SIOの課程でUnityを使って開発した小さなゲーム。", tags: ["Unity", "C#"] },
    ru: { name: "Игра на Unity", desc: "Небольшая игра на Unity, созданная в рамках BTS SIO.", tags: ["Unity", "C#"] },
    hi: { name: "Unity गेम", desc: "BTS SIO के दौरान Unity में बना छोटा गेम।", tags: ["Unity", "C#"] },
    ko: { name: "Unity 게임", desc: "BTS SIO 과정에서 Unity로 개발한 작은 게임.", tags: ["Unity", "C#"] },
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
    zh: { name: "Nao'Hed 网站", desc: "Nao'Hed 协会网站，Lucas 是该协会的创始会长。", tags: ["网页", "协会"] },
    ja: { name: "Nao'Hedサイト", desc: "Lucasが創設し代表を務める団体Nao'Hedのサイト。", tags: ["Web", "団体"] },
    ru: { name: "Сайт Nao'Hed", desc: "Сайт ассоциации Nao'Hed, основателем и президентом которой является Lucas.", tags: ["Веб", "Ассоциация"] },
    hi: { name: "Nao'Hed वेबसाइट", desc: "Nao'Hed संस्था की वेबसाइट, जिसके संस्थापक-अध्यक्ष Lucas हैं।", tags: ["वेब", "संस्था"] },
    ko: { name: "Nao'Hed 웹사이트", desc: "Lucas가 설립하고 회장을 맡은 단체 Nao'Hed의 웹사이트.", tags: ["웹", "단체"] },
  },
];

// Certifications — même structure que PROJECTS.
// "link" : URL ou chemin du certificat (ex : "certificats/mon-certificat.pdf" ou "https://…"), "#" = pas encore de lien.
// Remplace les deux exemples ci-dessous par tes vraies certifications.
const CERTIFICATIONS = [
  {
    link: "tryhackme.html",
    fr: { name: "TryHackMe", desc: "85 Salles complétées et 12534 points à l'heure actuelle, voici mon profil !", tags: ["Cybersecurité"] },
    en: { name: "TryHackMe", desc: "85 rooms completed and 12,534 points so far: here is my profile!", tags: ["Cybersecurity"] },
    es: { name: "TryHackMe", desc: "85 salas completadas y 12 534 puntos hasta ahora: ¡este es mi perfil!", tags: ["Ciberseguridad"] },
    de: { name: "TryHackMe", desc: "Bisher 85 Räume abgeschlossen und 12.534 Punkte: hier ist mein Profil!", tags: ["Cybersicherheit"] },
    pt: { name: "TryHackMe", desc: "85 salas concluídas e 12.534 pontos até agora: este é o meu perfil!", tags: ["Cibersegurança"] },
    it: { name: "TryHackMe", desc: "85 stanze completate e 12.534 punti finora: ecco il mio profilo!", tags: ["Cybersicurezza"] },
    nl: { name: "TryHackMe", desc: "Tot nu toe 85 rooms voltooid en 12.534 punten: dit is mijn profiel!", tags: ["Cybersecurity"] },
    zh: { name: "TryHackMe", desc: "目前已完成 85 个房间，获得 12534 分：这是我的主页！", tags: ["网络安全"] },
    ja: { name: "TryHackMe", desc: "これまでに85ルームをクリア、12,534ポイント獲得。こちらが私のプロフィールです！", tags: ["サイバーセキュリティ"] },
    ru: { name: "TryHackMe", desc: "Пройдено 85 комнат и набрано 12 534 очка — вот мой профиль!", tags: ["Кибербезопасность"] },
    hi: { name: "TryHackMe", desc: "अब तक 85 रूम पूरे और 12,534 अंक: यह रही मेरी प्रोफ़ाइल!", tags: ["साइबर सुरक्षा"] },
    ko: { name: "TryHackMe", desc: "지금까지 85개 룸 완료, 12,534점 획득: 제 프로필입니다!", tags: ["사이버 보안"] },
  },
  {
    link: "https://canva.link/ae6avkee0s8nx7b",
    fr: { name: "Mon Projet Professionnel", desc: "Voici la présentation de mon projet professionnel avec les certifications passées en 1ere année de BTS SIO SLAM", tags: ["À compléter"] },
    en: { name: "My Career Plan", desc: "A presentation of my career plan, with the certifications taken during the 1st year of BTS SIO SLAM.", tags: ["To be completed"] },
    es: { name: "Mi proyecto profesional", desc: "Presentación de mi proyecto profesional con las certificaciones obtenidas en el 1er año de BTS SIO SLAM.", tags: ["Por completar"] },
    de: { name: "Mein Berufsprojekt", desc: "Präsentation meines Berufsprojekts mit den Zertifizierungen aus dem 1. Jahr des BTS SIO SLAM.", tags: ["Noch offen"] },
    pt: { name: "Meu projeto profissional", desc: "Apresentação do meu projeto profissional com as certificações obtidas no 1.º ano do BTS SIO SLAM.", tags: ["A preencher"] },
    it: { name: "Il mio progetto professionale", desc: "Presentazione del mio progetto professionale con le certificazioni sostenute nel 1º anno di BTS SIO SLAM.", tags: ["Da completare"] },
    nl: { name: "Mijn loopbaanplan", desc: "Presentatie van mijn loopbaanplan met de certificeringen uit het 1e jaar van BTS SIO SLAM.", tags: ["Aan te vullen"] },
    zh: { name: "我的职业规划", desc: "介绍我的职业规划以及 BTS SIO SLAM 一年级考取的认证。", tags: ["待补充"] },
    ja: { name: "私のキャリアプラン", desc: "キャリアプランと、BTS SIO SLAM 1年次に取得した認定の紹介。", tags: ["追記予定"] },
    ru: { name: "Мой профессиональный проект", desc: "Презентация моего профессионального проекта и сертификаций 1-го курса BTS SIO SLAM.", tags: ["Дополняется"] },
    hi: { name: "मेरी करियर योजना", desc: "मेरी करियर योजना और BTS SIO SLAM के पहले वर्ष के प्रमाणन की प्रस्तुति।", tags: ["पूरा करना बाकी"] },
    ko: { name: "나의 진로 계획", desc: "진로 계획과 BTS SIO SLAM 1학년에 취득한 인증 소개.", tags: ["작성 예정"] },
  },
  {
    link: "https://cyber.gouv.fr/le-mooc-secnumacademie",
    fr: { name: "SecNumAcadémie", desc: "Attestation de suivi du MOOC de l'ANSSI : 4 modules (panorama de la SSI, sécurité de l'authentification, sécurité sur Internet, sécurité du poste de travail et nomadisme), validés à 80 % minimum.", tags: ["Cybersécurité"] },
    en: { name: "SecNumAcadémie", desc: "Completion certificate for the ANSSI MOOC: 4 modules (ISS overview, authentication security, Internet security, workstation and mobile security), each passed with at least 80%.", tags: ["Cybersecurity"] },
    es: { name: "SecNumAcadémie", desc: "Certificado de seguimiento del MOOC de la ANSSI: 4 módulos (panorama de la seguridad de los sistemas de información, autenticación, seguridad en Internet, puesto de trabajo y movilidad), superados con un mínimo del 80 %.", tags: ["Ciberseguridad"] },
    de: { name: "SecNumAcadémie", desc: "Teilnahmebescheinigung des ANSSI-MOOC: 4 Module (Überblick IT-Sicherheit, Authentifizierung, Sicherheit im Internet, Arbeitsplatz und mobiles Arbeiten), jeweils mit mindestens 80 % bestanden.", tags: ["Cybersicherheit"] },
    pt: { name: "SecNumAcadémie", desc: "Certificado de conclusão do MOOC da ANSSI: 4 módulos (panorama da segurança dos sistemas de informação, autenticação, segurança na Internet, posto de trabalho e mobilidade), aprovados com pelo menos 80 %.", tags: ["Cibersegurança"] },
    it: { name: "SecNumAcadémie", desc: "Attestato di frequenza del MOOC dell'ANSSI: 4 moduli (panoramica sulla sicurezza dei sistemi informativi, autenticazione, sicurezza su Internet, postazione di lavoro e mobilità), superati con almeno l'80 %.", tags: ["Cybersicurezza"] },
    nl: { name: "SecNumAcadémie", desc: "Bewijs van deelname aan de MOOC van ANSSI: 4 modules (overzicht informatiebeveiliging, authenticatie, veiligheid op internet, werkplek en mobiel werken), elk met minstens 80 % behaald.", tags: ["Cybersecurity"] },
    zh: { name: "SecNumAcadémie", desc: "ANSSI 慕课完成证明：4 个模块（信息系统安全概览、身份认证安全、互联网安全、工作终端与移动办公安全），每个模块得分不低于 80%。", tags: ["网络安全"] },
    ja: { name: "SecNumAcadémie", desc: "ANSSIのMOOC修了証：4モジュール（情報システムセキュリティ概論、認証のセキュリティ、インターネットのセキュリティ、業務端末とモバイル利用）を各80%以上で修了。", tags: ["サイバーセキュリティ"] },
    ru: { name: "SecNumAcadémie", desc: "Подтверждение прохождения MOOC от ANSSI: 4 модуля (обзор безопасности ИС, безопасность аутентификации, безопасность в интернете, рабочее место и мобильность), каждый сдан не менее чем на 80 %.", tags: ["Кибербезопасность"] },
    hi: { name: "SecNumAcadémie", desc: "ANSSI के MOOC का पूर्णता प्रमाण: 4 मॉड्यूल (सूचना प्रणाली सुरक्षा का अवलोकन, प्रमाणीकरण सुरक्षा, इंटरनेट सुरक्षा, कार्य-स्टेशन और मोबिलिटी), प्रत्येक में कम से कम 80%।", tags: ["साइबर सुरक्षा"] },
    ko: { name: "SecNumAcadémie", desc: "ANSSI MOOC 수료 증명: 4개 모듈(정보시스템 보안 개요, 인증 보안, 인터넷 보안, 업무용 단말과 모바일 보안), 각 80% 이상으로 통과.", tags: ["사이버 보안"] },
  },
  {
    link: "openclassrooms.html",
    fr: { name: "OpenClassrooms", desc: "Cours suivis sur OpenClassrooms : « Créez votre site web avec HTML5 et CSS3 » et « Testez fonctionnellement votre application PHP Symfony ». Voir le détail, classé par blocs de compétences.", tags: ["Développement"] },
    en: { name: "OpenClassrooms", desc: "Courses completed on OpenClassrooms: “Créez votre site web avec HTML5 et CSS3” and “Testez fonctionnellement votre application PHP Symfony”. See the details, sorted by competency block.", tags: ["Development"] },
    es: { name: "OpenClassrooms", desc: "Cursos realizados en OpenClassrooms: «Créez votre site web avec HTML5 et CSS3» y «Testez fonctionnellement votre application PHP Symfony». Ver el detalle, clasificado por bloques de competencias.", tags: ["Desarrollo"] },
    de: { name: "OpenClassrooms", desc: "Auf OpenClassrooms absolvierte Kurse: „Créez votre site web avec HTML5 et CSS3“ und „Testez fonctionnellement votre application PHP Symfony“. Details nach Kompetenzblöcken sortiert.", tags: ["Entwicklung"] },
    pt: { name: "OpenClassrooms", desc: "Cursos concluídos na OpenClassrooms: «Créez votre site web avec HTML5 et CSS3» e «Testez fonctionnellement votre application PHP Symfony». Veja o detalhe, classificado por blocos de competências.", tags: ["Desenvolvimento"] },
    it: { name: "OpenClassrooms", desc: "Corsi svolti su OpenClassrooms: «Créez votre site web avec HTML5 et CSS3» e «Testez fonctionnellement votre application PHP Symfony». Dettagli classificati per blocchi di competenze.", tags: ["Sviluppo"] },
    nl: { name: "OpenClassrooms", desc: "Op OpenClassrooms gevolgde cursussen: ‘Créez votre site web avec HTML5 et CSS3’ en ‘Testez fonctionnellement votre application PHP Symfony’. Details per competentieblok.", tags: ["Ontwikkeling"] },
    zh: { name: "OpenClassrooms", desc: "在 OpenClassrooms 完成的课程：《Créez votre site web avec HTML5 et CSS3》和《Testez fonctionnellement votre application PHP Symfony》。详情按能力模块分类。", tags: ["开发"] },
    ja: { name: "OpenClassrooms", desc: "OpenClassroomsで修了したコース：「Créez votre site web avec HTML5 et CSS3」と「Testez fonctionnellement votre application PHP Symfony」。能力ブロック別に詳細を掲載。", tags: ["開発"] },
    ru: { name: "OpenClassrooms", desc: "Курсы, пройденные на OpenClassrooms: «Créez votre site web avec HTML5 et CSS3» и «Testez fonctionnellement votre application PHP Symfony». Подробности по блокам компетенций.", tags: ["Разработка"] },
    hi: { name: "OpenClassrooms", desc: "OpenClassrooms पर पूरे किए गए कोर्स: «Créez votre site web avec HTML5 et CSS3» और «Testez fonctionnellement votre application PHP Symfony»। विवरण दक्षता ब्लॉक के अनुसार।", tags: ["विकास"] },
    ko: { name: "OpenClassrooms", desc: "OpenClassrooms에서 수료한 강의: 「Créez votre site web avec HTML5 et CSS3」와 「Testez fonctionnellement votre application PHP Symfony」. 역량 블록별 상세 내용.", tags: ["개발"] },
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
    "nav.skills": "COMPÉTENCES",
    "nav.education": "FORMATION",
    "nav.experience": "EXPÉRIENCE",
    "nav.projects": "PROJETS",
    "nav.cv": "CV",
    "nav.contact": "CONTACT",
    "nav.menu": "MENU",
    "theme.title": "THÈME",
    "theme.jeu-retro": "Jeu rétro",
    "nav.close": "FERMER",

    "status.home": "ACCUEIL",
    "status.profile": "PROFIL",
    "status.skills": "COMPÉTENCES",
    "status.education": "FORMATION",
    "status.experience": "EXPÉRIENCE",
    "status.projects": "PROJETS",
    "status.cv": "CV",
    "status.contact": "CONTACT",

    "footer.tagline": "Lucas Debruyne — Portfolio",

    "home.dialog.who": "LUCAS :",
    "home.intro": "Étudiant en BTS SIO SLAM, à la recherche d'une alternance en développement informatique dès septembre 2027.",
    "home.overview.title": "APERÇU",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Recherche alternance dès septembre 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Musique",
    "home.badge.football": "Football",
    "home.quick.profile.label": "PROFIL",
    "home.quick.profile.desc": "Qui je suis, en bref",
    "home.quick.skills.label": "COMPÉTENCES",
    "home.quick.skills.desc": "Compétences & langues",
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
    "projects.btn.skills": "COMPÉTENCES",
    "projects.btn.close": "RETOUR",
    "projects.empty.hint": "Clique sur un projet<br>dans la boîte →",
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
  },

  en: {
    "nav.home": "HOME",
    "nav.profile": "PROFILE",
    "nav.skills": "SKILLS",
    "nav.education": "EDUCATION",
    "nav.experience": "EXPERIENCE",
    "nav.projects": "PROJECTS",
    "nav.cv": "CV",
    "nav.contact": "CONTACT",
    "nav.menu": "MENU",
    "theme.title": "THEME",
    "theme.jeu-retro": "Retro game",
    "nav.close": "CLOSE",

    "status.home": "HOME",
    "status.profile": "PROFILE",
    "status.skills": "SKILLS",
    "status.education": "EDUCATION",
    "status.experience": "EXPERIENCE",
    "status.projects": "PROJECTS",
    "status.cv": "CV",
    "status.contact": "CONTACT",

    "footer.tagline": "Lucas Debruyne — Portfolio",

    "home.dialog.who": "LUCAS:",
    "home.intro": "First-year BTS SIO SLAM student, looking for a work-study placement in software development starting September 2027.",
    "home.overview.title": "OVERVIEW",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Looking for a work-study placement from September 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Music",
    "home.badge.football": "Football",
    "home.quick.profile.label": "PROFILE",
    "home.quick.profile.desc": "Who I am, in short",
    "home.quick.skills.label": "SKILLS",
    "home.quick.skills.desc": "Skills & languages",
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
    "projects.btn.skills": "SKILLS",
    "projects.btn.close": "BACK",
    "projects.empty.hint": "Click a project<br>in the box →",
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
  },

  es: {
    "nav.home": "INICIO",
    "nav.profile": "PERFIL",
    "nav.skills": "HABILIDADES",
    "nav.education": "FORMACIÓN",
    "nav.experience": "EXPERIENCIA",
    "nav.internship": "PRÁCTICAS",
    "nav.projects": "PROYECTOS",
    "nav.certifications": "CERTIFICADOS",
    "nav.cv": "CV",
    "nav.contact": "CONTACTO",
    "nav.menu": "MENÚ",
    "theme.title": "TEMA",
    "theme.jeu-retro": "Juego retro",
    "nav.close": "CERRAR",
    "status.home": "INICIO",
    "status.profile": "PERFIL",
    "status.skills": "HABILIDADES",
    "status.education": "FORMACIÓN",
    "status.experience": "EXPERIENCIA",
    "status.internship": "PRÁCTICAS",
    "status.projects": "PROYECTOS",
    "status.certifications": "CERTIFICADOS",
    "status.cv": "CV",
    "status.contact": "CONTACTO",
    "footer.tagline": "Lucas Debruyne — Portfolio",
    "home.dialog.who": "LUCAS:",
    "home.intro": "Estudiante de BTS SIO SLAM, busco una formación en alternancia en desarrollo informático a partir de septiembre de 2027.",
    "home.overview.title": "RESUMEN",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Busco alternancia desde septiembre de 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Música",
    "home.badge.football": "Fútbol",
    "home.quick.profile.label": "PERFIL",
    "home.quick.skills.label": "HABILIDADES",
    "home.quick.education.label": "FORMACIÓN",
    "home.quick.projects.label": "PROYECTOS",
    "home.quick.cv.label": "CV",
    "home.quick.contact.label": "CONTACTO",
    "home.quick.certs.label": "CERTIFICADOS",
    "home.quick.profile.desc": "Quién soy, en breve",
    "home.quick.skills.desc": "Habilidades e idiomas",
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
    "projects.btn.skills": "HABILIDADES",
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
    "nav.skills": "KÖNNEN",
    "nav.education": "BILDUNG",
    "nav.experience": "ERFAHRUNG",
    "nav.internship": "PRAKTIKUM",
    "nav.projects": "PROJEKTE",
    "nav.certifications": "ZERTIFIKATE",
    "nav.cv": "CV",
    "nav.contact": "KONTAKT",
    "nav.menu": "MENÜ",
    "theme.title": "THEMA",
    "theme.jeu-retro": "Retro-Spiel",
    "nav.close": "SCHLIESSEN",
    "status.home": "START",
    "status.profile": "PROFIL",
    "status.skills": "KÖNNEN",
    "status.education": "BILDUNG",
    "status.experience": "ERFAHRUNG",
    "status.internship": "PRAKTIKUM",
    "status.projects": "PROJEKTE",
    "status.certifications": "ZERTIFIKATE",
    "status.cv": "CV",
    "status.contact": "KONTAKT",
    "footer.tagline": "Lucas Debruyne — Portfolio",
    "home.dialog.who": "LUCAS:",
    "home.intro": "BTS-SIO-SLAM-Student auf der Suche nach einer dualen Ausbildungsstelle in der Softwareentwicklung ab September 2027.",
    "home.overview.title": "ÜBERBLICK",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Suche duale Stelle ab September 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Musik",
    "home.badge.football": "Fußball",
    "home.quick.profile.label": "PROFIL",
    "home.quick.skills.label": "KÖNNEN",
    "home.quick.education.label": "BILDUNG",
    "home.quick.projects.label": "PROJEKTE",
    "home.quick.cv.label": "CV",
    "home.quick.contact.label": "KONTAKT",
    "home.quick.certs.label": "ZERTIFIKATE",
    "home.quick.profile.desc": "Wer ich bin, kurz gesagt",
    "home.quick.skills.desc": "Fähigkeiten & Sprachen",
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
    "projects.btn.skills": "KÖNNEN",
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
    "nav.skills": "HABILIDADES",
    "nav.education": "FORMAÇÃO",
    "nav.experience": "EXPERIÊNCIA",
    "nav.internship": "ESTÁGIO",
    "nav.projects": "PROJETOS",
    "nav.certifications": "CERTIFICADOS",
    "nav.cv": "CV",
    "nav.contact": "CONTATO",
    "nav.menu": "MENU",
    "theme.title": "TEMA",
    "theme.jeu-retro": "Jogo retrô",
    "nav.close": "FECHAR",
    "status.home": "INÍCIO",
    "status.profile": "PERFIL",
    "status.skills": "HABILIDADES",
    "status.education": "FORMAÇÃO",
    "status.experience": "EXPERIÊNCIA",
    "status.internship": "ESTÁGIO",
    "status.projects": "PROJETOS",
    "status.certifications": "CERTIFICADOS",
    "status.cv": "CV",
    "status.contact": "CONTATO",
    "footer.tagline": "Lucas Debruyne — Portfolio",
    "home.dialog.who": "LUCAS:",
    "home.intro": "Estudante de BTS SIO SLAM, em busca de uma vaga de aprendiz (estudo e trabalho) em desenvolvimento de software a partir de setembro de 2027.",
    "home.overview.title": "RESUMO",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Busco vaga de aprendiz a partir de setembro de 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Música",
    "home.badge.football": "Futebol",
    "home.quick.profile.label": "PERFIL",
    "home.quick.skills.label": "HABILIDADES",
    "home.quick.education.label": "FORMAÇÃO",
    "home.quick.projects.label": "PROJETOS",
    "home.quick.cv.label": "CV",
    "home.quick.contact.label": "CONTATO",
    "home.quick.certs.label": "CERTIFICADOS",
    "home.quick.profile.desc": "Quem sou, em resumo",
    "home.quick.skills.desc": "Habilidades e idiomas",
    "home.quick.education.desc": "Minha trajetória escolar",
    "home.quick.projects.desc": "Meus trabalhos técnicos",
    "home.quick.certs.desc": "Todos os meus certificados",
    "home.quick.cv.desc": "Baixar PDF",
    "home.quick.contact.desc": "Meus contatos",
    "about.section.title": "SOBRE MIM",
    "about.dialog.who": "SOBRE MIM:",
    "about.intro": "Estudante do 1.º ano do BTS SIO, especialidade SLAM (Soluções de Software e Aplicações Empresariais), no Lycée Carcouet, em Nantes. Busco uma vaga de aprendiz (estudo e trabalho) em desenvolvimento de software a partir de setembro de 2027.",
    "about.badge.foot": "FUTEBOL",
    "about.badge.code": "CÓDIGO",
    "about.badge.music": "MÚSICA",
    "about.badge.design": "DESIGN",
    "skills.title.tech": "HABILIDADES TÉCNICAS",
    "skills.title.languages": "IDIOMAS",
    "education.section.title": "TRAJETÓRIA — EDUCAÇÃO",
    "education.bts.date": "SET. 2025 — JUNHO 2027",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>Desenvolvimento de aplicações web e mobile (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>Concepção e manutenção de bancos de dados (MySQL, SQL Server)</li>
        <li>Análise das necessidades dos usuários e redação de documentos técnicos</li>
        <li>Aprendizado do framework web Bootstrap</li>
        <li>Implementação, teste e implantação de aplicações empresariais</li>
        <li>Projetos: jogo em Unity, jogo de dados Craps em C#, site de gerenciamento de uma corrida de ciclismo (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "SET. 2022 — JULHO 2025",
    "education.bac.title": "Ensino médio geral francês (Bac) — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>Base sólida em algoritmos e programação (principalmente Python)</li>
        <li>Concepção de programas: funções, estruturas de dados, recursividade</li>
        <li>Compreensão das arquiteturas de computadores (redes, sistemas, bancos de dados)</li>
        <li>Raciocínio matemático, lógica, estatística e modelagem</li>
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
      <p>IP Développement é a empresa onde fiz meu estágio.</p>
      <ul class="stage-facts">
        <li><b>Setor</b>: Venda de equipamentos de rede e informática</li>
        <li><b>Localização</b>: 1 unidade em Nantes (Treillières), 1 unidade em Béziers</li>
        <li><b>Número de funcionários</b>: 2</li>
        <li><b>Projeto em que trabalhamos</b>:</li>
      </ul>
      `,
    "stage.work.title": "O QUE FIZ",
    "stage.work.text": `
      <p>Durante o estágio, trabalhei na parte Backend (a parte em amarelo no diagrama). Concretamente, padronizei as chamadas de API dos fornecedores para torná-las compatíveis com a nossa API e construí as chamadas de API aos fornecedores para extrair as informações dos produtos que vendemos através deles.</p>
      <p class="stage-techs"><b>Tecnologias utilizadas</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "Adicione uma foto aqui",
    "experience.internship.date": "[Datas do estágio]",
    "experience.internship.title": "Estagiário de Desenvolvimento Backend — IP Développement",
    "experience.internship.list": `
        <li>Padronização das chamadas de API dos fornecedores para torná-las compatíveis com a nossa API</li>
        <li>Construção das chamadas de API aos fornecedores para extrair informações dos produtos vendidos</li>
        <li>Tecnologias: Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "Ver detalhes do estágio →",
    "projects.hero.title": "PROJETOS",
    "projects.section.title": "PROJETOS DE TI",
    "projects.btn.skills": "HABILIDADES",
    "projects.btn.close": "VOLTAR",
    "projects.empty.hint": "Clique num projeto<br>na caixa →",
    "projects.count.suffix": "PROJETOS",
    "projects.link.pending": "LINK EM BREVE",
    "projects.link.view": "VER PROJETO",
    "projects.data.label": "DETALHES DO PROJETO",
    "projects.filter.all": "TODOS",
    "certs.section.title": "MEUS CERTIFICADOS",
    "certs.empty.hint": "Clique num certificado<br>na caixa →",
    "certs.count.suffix": "CERTIFICADOS",
    "certs.data.label": "DETALHES",
    "certs.link.pending": "LINK EM BREVE",
    "certs.link.view": "VER CERTIFICADO",
    "cv.section.title": "CURRÍCULO",
    "cv.intro": "Confira toda a minha trajetória, habilidades e contatos no meu currículo.",
    "cv.download.button": "BAIXAR CURRÍCULO",
    "cv.item.formation.label": "FORMAÇÃO",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "HABILIDADES",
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
    "nav.skills": "COMPETENZE",
    "nav.education": "FORMAZIONE",
    "nav.experience": "ESPERIENZA",
    "nav.internship": "STAGE",
    "nav.projects": "PROGETTI",
    "nav.certifications": "ATTESTATI",
    "nav.cv": "CV",
    "nav.contact": "CONTATTI",
    "nav.menu": "MENU",
    "theme.title": "TEMA",
    "theme.jeu-retro": "Gioco retrò",
    "nav.close": "CHIUDI",
    "status.home": "HOME",
    "status.profile": "PROFILO",
    "status.skills": "COMPETENZE",
    "status.education": "FORMAZIONE",
    "status.experience": "ESPERIENZA",
    "status.internship": "STAGE",
    "status.projects": "PROGETTI",
    "status.certifications": "ATTESTATI",
    "status.cv": "CV",
    "status.contact": "CONTATTI",
    "footer.tagline": "Lucas Debruyne — Portfolio",
    "home.dialog.who": "LUCAS:",
    "home.intro": "Studente di BTS SIO SLAM, cerco un percorso in alternanza scuola-lavoro nello sviluppo software da settembre 2027.",
    "home.overview.title": "PANORAMICA",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Cerco un’alternanza da settembre 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Musica",
    "home.badge.football": "Calcio",
    "home.quick.profile.label": "PROFILO",
    "home.quick.skills.label": "COMPETENZE",
    "home.quick.education.label": "FORMAZIONE",
    "home.quick.projects.label": "PROGETTI",
    "home.quick.cv.label": "CV",
    "home.quick.contact.label": "CONTATTI",
    "home.quick.certs.label": "ATTESTATI",
    "home.quick.profile.desc": "Chi sono, in breve",
    "home.quick.skills.desc": "Competenze e lingue",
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
    "projects.btn.skills": "COMPETENZE",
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
    "nav.skills": "VAARDIGHEDEN",
    "nav.education": "OPLEIDING",
    "nav.experience": "ERVARING",
    "nav.internship": "STAGE",
    "nav.projects": "PROJECTEN",
    "nav.certifications": "CERTIFICATEN",
    "nav.cv": "CV",
    "nav.contact": "CONTACT",
    "nav.menu": "MENU",
    "theme.title": "THEMA",
    "theme.jeu-retro": "Retrospel",
    "nav.close": "SLUITEN",
    "status.home": "HOME",
    "status.profile": "PROFIEL",
    "status.skills": "VAARDIGHEDEN",
    "status.education": "OPLEIDING",
    "status.experience": "ERVARING",
    "status.internship": "STAGE",
    "status.projects": "PROJECTEN",
    "status.certifications": "CERTIFICATEN",
    "status.cv": "CV",
    "status.contact": "CONTACT",
    "footer.tagline": "Lucas Debruyne — Portfolio",
    "home.dialog.who": "LUCAS:",
    "home.intro": "Student BTS SIO SLAM, op zoek naar een duale leerwerkplek in softwareontwikkeling vanaf september 2027.",
    "home.overview.title": "OVERZICHT",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Zoekt een leerwerkplek vanaf september 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "Muziek",
    "home.badge.football": "Voetbal",
    "home.quick.profile.label": "PROFIEL",
    "home.quick.skills.label": "VAARDIGHEDEN",
    "home.quick.education.label": "OPLEIDING",
    "home.quick.projects.label": "PROJECTEN",
    "home.quick.cv.label": "CV",
    "home.quick.contact.label": "CONTACT",
    "home.quick.certs.label": "CERTIFICATEN",
    "home.quick.profile.desc": "Wie ik ben, in het kort",
    "home.quick.skills.desc": "Vaardigheden & talen",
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
    "projects.btn.skills": "VAARDIGHEDEN",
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

  zh: {
    "nav.home": "首页",
    "nav.profile": "简介",
    "nav.skills": "技能",
    "nav.education": "教育",
    "nav.experience": "经历",
    "nav.internship": "实习",
    "nav.projects": "项目",
    "nav.certifications": "证书",
    "nav.cv": "简历",
    "nav.contact": "联系",
    "nav.menu": "菜单",
    "theme.title": "主题",
    "theme.jeu-retro": "复古游戏",
    "nav.close": "关闭",
    "status.home": "首页",
    "status.profile": "简介",
    "status.skills": "技能",
    "status.education": "教育",
    "status.experience": "经历",
    "status.internship": "实习",
    "status.projects": "项目",
    "status.certifications": "证书",
    "status.cv": "简历",
    "status.contact": "联系",
    "footer.tagline": "Lucas Debruyne — Portfolio",
    "home.dialog.who": "LUCAS：",
    "home.intro": "BTS SIO SLAM 学生，寻找 2027 年 9 月起的软件开发工学交替岗位。",
    "home.overview.title": "概览",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>寻找 2027 年 9 月起的工学交替岗位",
    "home.badge.python": "Python",
    "home.badge.web": "网页",
    "home.badge.unity": "Unity",
    "home.badge.music": "音乐",
    "home.badge.football": "足球",
    "home.quick.profile.label": "简介",
    "home.quick.skills.label": "技能",
    "home.quick.education.label": "教育",
    "home.quick.projects.label": "项目",
    "home.quick.cv.label": "简历",
    "home.quick.contact.label": "联系",
    "home.quick.certs.label": "证书",
    "home.quick.profile.desc": "简单介绍我自己",
    "home.quick.skills.desc": "技能与语言",
    "home.quick.education.desc": "我的学习经历",
    "home.quick.projects.desc": "我的技术作品",
    "home.quick.certs.desc": "我的全部证书",
    "home.quick.cv.desc": "下载 PDF",
    "home.quick.contact.desc": "我的联系方式",
    "about.section.title": "关于我",
    "about.dialog.who": "关于我：",
    "about.intro": "南特 Carcouet 高中 BTS SIO 一年级学生，专业方向 SLAM（软件解决方案与企业应用）。寻找 2027 年 9 月起的软件开发工学交替岗位。",
    "about.badge.foot": "足球",
    "about.badge.code": "编程",
    "about.badge.music": "音乐",
    "about.badge.design": "平面设计",
    "skills.title.tech": "专业技能",
    "skills.title.languages": "语言",
    "education.section.title": "路线 — 教育",
    "education.bts.date": "2025年9月 — 2027年6月",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>开发网页和移动应用（HTML、CSS、JavaScript、PHP、Python…）</li>
        <li>数据库设计与维护（MySQL、SQL Server）</li>
        <li>用户需求分析与技术文档编写</li>
        <li>学习网页框架 Bootstrap</li>
        <li>业务应用的实施、测试与部署</li>
        <li>作品：Unity 游戏、C# 版 Craps 骰子游戏、自行车赛管理网站（HTML/PHP/CSS）</li>
      `,
    "education.bac.date": "2022年9月 — 2025年7月",
    "education.bac.title": "法国普通高中会考 — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>扎实的算法与编程基础（以 Python 为主）</li>
        <li>程序设计：函数、数据结构、递归</li>
        <li>理解计算机体系（网络、系统、数据库）</li>
        <li>数学推理、逻辑、统计与建模</li>
        <li>作品：巴黎地铁路线优化器（Dijkstra 算法）、Python 版“Football Manager”类游戏、FIFA Ultimate Team 卡片生成器（HTML/JS）</li>
      `,
    "experience.section.title": "社团活动",
    "experience.naohed.date": "2025年1月 — 至今",
    "experience.naohed.title": "会长兼创始人，Nao'Hed (Nantes)",
    "experience.naohed.list": `
        <li>协会网页的开发与维护</li>
        <li>制作超过 270 个视觉素材与帖子（Instagram、Twitter/X、Facebook）</li>
      `,
    "stage.company.title": "公司 — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement 是我完成实习的公司。</p>
      <ul class="stage-facts">
        <li><b>行业</b>: 网络 IT 设备销售</li>
        <li><b>地点</b>: 南特（Treillières）1 家分部，贝济耶 1 家分部</li>
        <li><b>员工人数</b>: 2</li>
        <li><b>我们参与的项目</b>:</li>
      </ul>
      `,
    "stage.work.title": "我的工作",
    "stage.work.text": `
      <p>实习期间我负责后端部分（示意图中黄色部分）。具体来说，我对供应商的 API 调用进行了标准化，使其与我们的 API 兼容，并编写了对供应商的 API 调用，以提取我们通过其销售的产品信息。</p>
      <p class="stage-techs"><b>使用技术</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "在此添加照片",
    "experience.internship.date": "[实习日期]",
    "experience.internship.title": "后端开发实习生 — IP Développement",
    "experience.internship.list": `
        <li>标准化供应商 API 调用，使其与我们的 API 兼容</li>
        <li>编写对供应商的 API 调用，提取所售产品信息</li>
        <li>技术：Postman、Bruno、PHP、CURL</li>
      `,
    "experience.internship.link": "查看实习详情 →",
    "projects.hero.title": "项目",
    "projects.section.title": "IT 项目",
    "projects.btn.skills": "技能",
    "projects.btn.close": "返回",
    "projects.empty.hint": "点击盒子里的<br>项目 →",
    "projects.count.suffix": "个项目",
    "projects.link.pending": "链接即将添加",
    "projects.link.view": "查看项目",
    "projects.data.label": "项目详情",
    "projects.filter.all": "全部",
    "certs.section.title": "我的证书",
    "certs.empty.hint": "点击盒子里的<br>证书 →",
    "certs.count.suffix": "项证书",
    "certs.data.label": "详情",
    "certs.link.pending": "链接即将添加",
    "certs.link.view": "查看证书",
    "cv.section.title": "简历",
    "cv.intro": "我的完整经历、技能和联系方式都在简历中。",
    "cv.download.button": "下载简历",
    "cv.item.formation.label": "教育",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "技能",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "语言",
    "cv.item.languages.value": "英语、德语、布列塔尼语",
    "cv.item.passions.label": "爱好",
    "cv.item.passions.value": "足球、音乐、平面设计",
    "contact.section.title": "联系",
    "contact.label.email": "电子邮箱",
    "contact.label.location": "所在地",
    "contact.value.location": "法国 Nort-sur-Erdre",
  },

  ja: {
    "nav.home": "ホーム",
    "nav.profile": "プロフィール",
    "nav.skills": "スキル",
    "nav.education": "学歴",
    "nav.experience": "経験",
    "nav.internship": "インターン",
    "nav.projects": "制作物",
    "nav.certifications": "資格",
    "nav.cv": "履歴書",
    "nav.contact": "連絡先",
    "nav.menu": "メニュー",
    "theme.title": "テーマ",
    "theme.jeu-retro": "レトロゲーム",
    "nav.close": "閉じる",
    "status.home": "ホーム",
    "status.profile": "プロフィール",
    "status.skills": "スキル",
    "status.education": "学歴",
    "status.experience": "経験",
    "status.internship": "インターン",
    "status.projects": "制作物",
    "status.certifications": "資格",
    "status.cv": "履歴書",
    "status.contact": "連絡先",
    "footer.tagline": "Lucas Debruyne — Portfolio",
    "home.dialog.who": "LUCAS：",
    "home.intro": "BTS SIO SLAMの学生です。2027年9月からのソフトウェア開発の見習い契約（学業と就業の両立）先を探しています。",
    "home.overview.title": "概要",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>2027年9月からの見習い先を募集中",
    "home.badge.python": "Python",
    "home.badge.web": "Web",
    "home.badge.unity": "Unity",
    "home.badge.music": "音楽",
    "home.badge.football": "サッカー",
    "home.quick.profile.label": "プロフィール",
    "home.quick.skills.label": "スキル",
    "home.quick.education.label": "学歴",
    "home.quick.projects.label": "制作物",
    "home.quick.cv.label": "履歴書",
    "home.quick.contact.label": "連絡先",
    "home.quick.certs.label": "資格",
    "home.quick.profile.desc": "自己紹介",
    "home.quick.skills.desc": "スキルと語学",
    "home.quick.education.desc": "これまでの学歴",
    "home.quick.projects.desc": "技術的な制作物",
    "home.quick.certs.desc": "取得した資格一覧",
    "home.quick.cv.desc": "PDFをダウンロード",
    "home.quick.contact.desc": "連絡方法",
    "about.section.title": "自己紹介",
    "about.dialog.who": "自己紹介：",
    "about.intro": "ナントのCarcouet高校、BTS SIO 1年生。専攻はSLAM（ソフトウェアソリューションと業務アプリケーション）です。2027年9月からのソフトウェア開発の見習い先を探しています。",
    "about.badge.foot": "サッカー",
    "about.badge.code": "コード",
    "about.badge.music": "音楽",
    "about.badge.design": "デザイン",
    "skills.title.tech": "技術スキル",
    "skills.title.languages": "言語",
    "education.section.title": "ルート — 学歴",
    "education.bts.date": "2025年9月 — 2027年6月",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>Web・モバイルアプリ開発（HTML、CSS、JavaScript、PHP、Pythonなど）</li>
        <li>データベースの設計と保守（MySQL、SQL Server）</li>
        <li>ユーザー要件の分析と技術文書の作成</li>
        <li>WebフレームワークBootstrapの学習</li>
        <li>業務アプリの導入、テスト、デプロイ</li>
        <li>制作物：Unityゲーム、C#のダイスゲーム「クラップス」、自転車レース管理サイト（HTML/PHP/CSS）</li>
      `,
    "education.bac.date": "2022年9月 — 2025年7月",
    "education.bac.title": "フランス普通バカロレア — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>アルゴリズムとプログラミングの確かな基礎（主にPython）</li>
        <li>プログラム設計：関数、データ構造、再帰</li>
        <li>コンピュータ構成の理解（ネットワーク、システム、データベース）</li>
        <li>数学的思考、論理、統計、モデリング</li>
        <li>制作物：パリの地下鉄経路最適化ツール（ダイクストラ法）、Pythonの「Football Manager」風ゲーム、FIFA Ultimate Teamカードジェネレーター（HTML/JS）</li>
      `,
    "experience.section.title": "団体活動",
    "experience.naohed.date": "2025年1月 — 現在",
    "experience.naohed.title": "代表・創設者、Nao'Hed (Nantes)",
    "experience.naohed.list": `
        <li>団体のWebページの開発と保守</li>
        <li>270点以上のビジュアルと投稿を制作（Instagram、Twitter/X、Facebook）</li>
      `,
    "stage.company.title": "企業 — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développementは、私がインターンを行った会社です。</p>
      <ul class="stage-facts">
        <li><b>業種</b>: ネットワークIT機器の販売</li>
        <li><b>所在地</b>: ナント（Treillières）に1拠点、ベジエに1拠点</li>
        <li><b>従業員数</b>: 2</li>
        <li><b>取り組んだプロジェクト</b>:</li>
      </ul>
      `,
    "stage.work.title": "担当した仕事",
    "stage.work.text": `
      <p>インターンではバックエンド部分（図の黄色の部分）を担当しました。具体的には、仕入先のAPI呼び出しを自社APIと互換になるよう正規化し、仕入先経由で販売する製品の情報を取得するためのAPI呼び出しを構築しました。</p>
      <p class="stage-techs"><b>使用技術</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "ここに写真を追加",
    "experience.internship.date": "[インターン期間]",
    "experience.internship.title": "バックエンド開発インターン — IP Développement",
    "experience.internship.list": `
        <li>仕入先のAPI呼び出しを自社API向けに正規化</li>
        <li>販売製品の情報を取得するAPI呼び出しを構築</li>
        <li>技術：Postman、Bruno、PHP、CURL</li>
      `,
    "experience.internship.link": "インターンの詳細を見る →",
    "projects.hero.title": "制作物",
    "projects.section.title": "IT制作物",
    "projects.btn.skills": "スキル",
    "projects.btn.close": "戻る",
    "projects.empty.hint": "ボックスの制作物を<br>クリック →",
    "projects.count.suffix": "件の制作物",
    "projects.link.pending": "リンク準備中",
    "projects.link.view": "制作物を見る",
    "projects.data.label": "制作物の詳細",
    "projects.filter.all": "すべて",
    "certs.section.title": "取得資格",
    "certs.empty.hint": "ボックスの資格を<br>クリック →",
    "certs.count.suffix": "件の資格",
    "certs.data.label": "詳細",
    "certs.link.pending": "リンク準備中",
    "certs.link.view": "証明書を見る",
    "cv.section.title": "履歴書",
    "cv.intro": "経歴、スキル、連絡先は履歴書にまとめています。",
    "cv.download.button": "履歴書をダウンロード",
    "cv.item.formation.label": "学歴",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "スキル",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "言語",
    "cv.item.languages.value": "英語、ドイツ語、ブルトン語",
    "cv.item.passions.label": "趣味",
    "cv.item.passions.value": "サッカー、音楽、デザイン",
    "contact.section.title": "連絡先",
    "contact.label.email": "メール",
    "contact.label.location": "所在地",
    "contact.value.location": "フランス、Nort-sur-Erdre",
  },

  ru: {
    "nav.home": "ГЛАВНАЯ",
    "nav.profile": "ПРОФИЛЬ",
    "nav.skills": "НАВЫКИ",
    "nav.education": "УЧЁБА",
    "nav.experience": "ОПЫТ",
    "nav.internship": "СТАЖИРОВКА",
    "nav.projects": "ПРОЕКТЫ",
    "nav.certifications": "СЕРТИФИКАТЫ",
    "nav.cv": "РЕЗЮМЕ",
    "nav.contact": "КОНТАКТЫ",
    "nav.menu": "МЕНЮ",
    "theme.title": "ТЕМА",
    "theme.jeu-retro": "Ретро-игра",
    "nav.close": "ЗАКРЫТЬ",
    "status.home": "ГЛАВНАЯ",
    "status.profile": "ПРОФИЛЬ",
    "status.skills": "НАВЫКИ",
    "status.education": "УЧЁБА",
    "status.experience": "ОПЫТ",
    "status.internship": "СТАЖИРОВКА",
    "status.projects": "ПРОЕКТЫ",
    "status.certifications": "СЕРТИФИКАТЫ",
    "status.cv": "РЕЗЮМЕ",
    "status.contact": "КОНТАКТЫ",
    "footer.tagline": "Lucas Debruyne — Portfolio",
    "home.dialog.who": "LUCAS:",
    "home.intro": "Студент BTS SIO SLAM, ищу место по программе совмещения учёбы и работы в разработке ПО с сентября 2027 года.",
    "home.overview.title": "ОБЗОР",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>Ищу практику с учёбой с сентября 2027",
    "home.badge.python": "Python",
    "home.badge.web": "Веб",
    "home.badge.unity": "Unity",
    "home.badge.music": "Музыка",
    "home.badge.football": "Футбол",
    "home.quick.profile.label": "ПРОФИЛЬ",
    "home.quick.skills.label": "НАВЫКИ",
    "home.quick.education.label": "УЧЁБА",
    "home.quick.projects.label": "ПРОЕКТЫ",
    "home.quick.cv.label": "РЕЗЮМЕ",
    "home.quick.contact.label": "КОНТАКТЫ",
    "home.quick.certs.label": "СЕРТИФИКАТЫ",
    "home.quick.profile.desc": "Коротко обо мне",
    "home.quick.skills.desc": "Навыки и языки",
    "home.quick.education.desc": "Моё образование",
    "home.quick.projects.desc": "Мои технические работы",
    "home.quick.certs.desc": "Все мои сертификаты",
    "home.quick.cv.desc": "Скачать PDF",
    "home.quick.contact.desc": "Мои контакты",
    "about.section.title": "ОБО МНЕ",
    "about.dialog.who": "ОБО МНЕ:",
    "about.intro": "Студент 1-го курса BTS SIO, специализация SLAM (программные решения и бизнес-приложения), лицей Carcouet в Нанте. Ищу место по программе совмещения учёбы и работы в разработке ПО с сентября 2027 года.",
    "about.badge.foot": "ФУТБОЛ",
    "about.badge.code": "КОД",
    "about.badge.music": "МУЗЫКА",
    "about.badge.design": "ДИЗАЙН",
    "skills.title.tech": "ТЕХНИЧЕСКИЕ НАВЫКИ",
    "skills.title.languages": "ЯЗЫКИ",
    "education.section.title": "МАРШРУТ — УЧЁБА",
    "education.bts.date": "СЕНТ. 2025 — ИЮНЬ 2027",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>Разработка веб- и мобильных приложений (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>Проектирование и поддержка баз данных (MySQL, SQL Server)</li>
        <li>Анализ потребностей пользователей и техническая документация</li>
        <li>Изучение веб-фреймворка Bootstrap</li>
        <li>Внедрение, тестирование и развёртывание бизнес-приложений</li>
        <li>Проекты: игра на Unity, игра в кости «Крэпс» на C#, сайт управления велогонкой (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "СЕНТ. 2022 — ИЮЛЬ 2025",
    "education.bac.title": "Французский общий бакалавриат — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>Прочная база по алгоритмам и программированию (в основном Python)</li>
        <li>Проектирование программ: функции, структуры данных, рекурсия</li>
        <li>Понимание архитектуры ИТ (сети, системы, базы данных)</li>
        <li>Математическое и логическое мышление, статистика и моделирование</li>
        <li>Проекты: оптимизатор маршрутов парижского метро (алгоритм Дейкстры), игра в духе «Football Manager» на Python, генератор карточек FIFA Ultimate Team (HTML/JS)</li>
      `,
    "experience.section.title": "ОБЩЕСТВЕННАЯ РАБОТА",
    "experience.naohed.date": "ЯНВАРЬ 2025 — Н. ВР.",
    "experience.naohed.title": "Президент и основатель, Nao'Hed (Nantes)",
    "experience.naohed.list": `
        <li>Разработка и поддержка веб-страниц ассоциации</li>
        <li>Создание более 270 визуалов и публикаций (Instagram, Twitter/X, Facebook)</li>
      `,
    "stage.company.title": "КОМПАНИЯ — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement — компания, где я проходил стажировку.</p>
      <ul class="stage-facts">
        <li><b>Сфера</b>: Продажа сетевого ИТ-оборудования</li>
        <li><b>Расположение</b>: 1 офис в Нанте (Treillières), 1 офис в Безье</li>
        <li><b>Число сотрудников</b>: 2</li>
        <li><b>Проект, над которым мы работали</b>:</li>
      </ul>
      `,
    "stage.work.title": "ЧТО Я ДЕЛАЛ",
    "stage.work.text": `
      <p>Во время стажировки я работал над бэкендом (на схеме выделен жёлтым). Я привёл API-запросы поставщиков к единому формату для совместимости с нашим API и создал запросы к поставщикам для получения информации о товарах, которые мы продаём через них.</p>
      <p class="stage-techs"><b>Технологии</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "Добавьте фото сюда",
    "experience.internship.date": "[Даты стажировки]",
    "experience.internship.title": "Стажёр-бэкенд-разработчик — IP Développement",
    "experience.internship.list": `
        <li>Унификация API-запросов поставщиков для совместимости с нашим API</li>
        <li>Создание API-запросов к поставщикам для получения данных о товарах</li>
        <li>Технологии: Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "Подробнее о стажировке →",
    "projects.hero.title": "ПРОЕКТЫ",
    "projects.section.title": "ИТ-ПРОЕКТЫ",
    "projects.btn.skills": "НАВЫКИ",
    "projects.btn.close": "НАЗАД",
    "projects.empty.hint": "Нажмите на проект<br>в боксе →",
    "projects.count.suffix": "ПРОЕКТОВ",
    "projects.link.pending": "ССЫЛКА СКОРО",
    "projects.link.view": "ОТКРЫТЬ ПРОЕКТ",
    "projects.data.label": "О ПРОЕКТЕ",
    "projects.filter.all": "ВСЕ",
    "certs.section.title": "МОИ СЕРТИФИКАТЫ",
    "certs.empty.hint": "Нажмите на сертификат<br>в боксе →",
    "certs.count.suffix": "СЕРТИФИКАТОВ",
    "certs.data.label": "ПОДРОБНОСТИ",
    "certs.link.pending": "ССЫЛКА СКОРО",
    "certs.link.view": "ОТКРЫТЬ СЕРТИФИКАТ",
    "cv.section.title": "РЕЗЮМЕ",
    "cv.intro": "Весь мой путь, навыки и контакты — в моём резюме.",
    "cv.download.button": "СКАЧАТЬ РЕЗЮМЕ",
    "cv.item.formation.label": "УЧЁБА",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "НАВЫКИ",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "ЯЗЫКИ",
    "cv.item.languages.value": "Английский, немецкий, бретонский",
    "cv.item.passions.label": "УВЛЕЧЕНИЯ",
    "cv.item.passions.value": "Футбол, музыка, графический дизайн",
    "contact.section.title": "КОНТАКТЫ",
    "contact.label.email": "ЭЛ. ПОЧТА",
    "contact.label.location": "ГОРОД",
    "contact.value.location": "Nort-sur-Erdre, Франция",
  },

  hi: {
    "nav.home": "होम",
    "nav.profile": "प्रोफ़ाइल",
    "nav.skills": "कौशल",
    "nav.education": "शिक्षा",
    "nav.experience": "अनुभव",
    "nav.internship": "इंटर्नशिप",
    "nav.projects": "प्रोजेक्ट",
    "nav.certifications": "प्रमाणपत्र",
    "nav.cv": "सीवी",
    "nav.contact": "संपर्क",
    "nav.menu": "मेनू",
    "theme.title": "थीम",
    "theme.jeu-retro": "रेट्रो गेम",
    "nav.close": "बंद करें",
    "status.home": "होम",
    "status.profile": "प्रोफ़ाइल",
    "status.skills": "कौशल",
    "status.education": "शिक्षा",
    "status.experience": "अनुभव",
    "status.internship": "इंटर्नशिप",
    "status.projects": "प्रोजेक्ट",
    "status.certifications": "प्रमाणपत्र",
    "status.cv": "सीवी",
    "status.contact": "संपर्क",
    "footer.tagline": "Lucas Debruyne — Portfolio",
    "home.dialog.who": "LUCAS:",
    "home.intro": "BTS SIO SLAM का छात्र हूँ और सितंबर 2027 से सॉफ़्टवेयर विकास में पढ़ाई के साथ काम (अप्रेंटिसशिप) का अवसर खोज रहा हूँ।",
    "home.overview.title": "झलक",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>सितंबर 2027 से अप्रेंटिसशिप की तलाश",
    "home.badge.python": "Python",
    "home.badge.web": "वेब",
    "home.badge.unity": "Unity",
    "home.badge.music": "संगीत",
    "home.badge.football": "फ़ुटबॉल",
    "home.quick.profile.label": "प्रोफ़ाइल",
    "home.quick.skills.label": "कौशल",
    "home.quick.education.label": "शिक्षा",
    "home.quick.projects.label": "प्रोजेक्ट",
    "home.quick.cv.label": "सीवी",
    "home.quick.contact.label": "संपर्क",
    "home.quick.certs.label": "प्रमाणपत्र",
    "home.quick.profile.desc": "संक्षेप में मेरा परिचय",
    "home.quick.skills.desc": "कौशल और भाषाएँ",
    "home.quick.education.desc": "मेरी पढ़ाई",
    "home.quick.projects.desc": "मेरे तकनीकी काम",
    "home.quick.certs.desc": "मेरे सभी प्रमाणपत्र",
    "home.quick.cv.desc": "PDF डाउनलोड करें",
    "home.quick.contact.desc": "मेरी संपर्क जानकारी",
    "about.section.title": "मेरे बारे में",
    "about.dialog.who": "मेरे बारे में:",
    "about.intro": "नांत के Lycée Carcouet में BTS SIO के पहले वर्ष का छात्र, विशेषज्ञता SLAM (सॉफ़्टवेयर समाधान और व्यावसायिक एप्लिकेशन)। सितंबर 2027 से सॉफ़्टवेयर विकास में अप्रेंटिसशिप खोज रहा हूँ।",
    "about.badge.foot": "फ़ुटबॉल",
    "about.badge.code": "कोड",
    "about.badge.music": "संगीत",
    "about.badge.design": "डिज़ाइन",
    "skills.title.tech": "तकनीकी कौशल",
    "skills.title.languages": "भाषाएँ",
    "education.section.title": "सफ़र — शिक्षा",
    "education.bts.date": "सितं. 2025 — जून 2027",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>वेब और मोबाइल एप्लिकेशन विकास (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>डेटाबेस डिज़ाइन और रखरखाव (MySQL, SQL Server)</li>
        <li>उपयोगकर्ता ज़रूरतों का विश्लेषण और तकनीकी दस्तावेज़</li>
        <li>वेब फ़्रेमवर्क Bootstrap सीखना</li>
        <li>व्यावसायिक एप्लिकेशन की स्थापना, परीक्षण और परिनियोजन</li>
        <li>प्रोजेक्ट: Unity गेम, C# में Craps पासा खेल, साइकिल रेस प्रबंधन वेबसाइट (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "सितं. 2022 — जुलाई 2025",
    "education.bac.title": "फ़्रांसीसी सामान्य बैकलॉरिएट — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>एल्गोरिद्म और प्रोग्रामिंग की मज़बूत नींव (मुख्यतः Python)</li>
        <li>प्रोग्राम डिज़ाइन: फ़ंक्शन, डेटा संरचनाएँ, रिकर्शन</li>
        <li>कंप्यूटर संरचनाओं की समझ (नेटवर्क, सिस्टम, डेटाबेस)</li>
        <li>गणितीय तर्क, लॉजिक, सांख्यिकी और मॉडलिंग</li>
        <li>प्रोजेक्ट: पेरिस मेट्रो मार्ग ऑप्टिमाइज़र (Dijkstra एल्गोरिद्म), Python में «Football Manager» जैसा गेम, FIFA Ultimate Team कार्ड जनरेटर (HTML/JS)</li>
      `,
    "experience.section.title": "सामुदायिक कार्य",
    "experience.naohed.date": "जनवरी 2025 — अब तक",
    "experience.naohed.title": "अध्यक्ष व संस्थापक, Nao'Hed (Nantes)",
    "experience.naohed.list": `
        <li>संस्था के वेब पेजों का विकास और रखरखाव</li>
        <li>270 से अधिक ग्राफ़िक्स और पोस्ट बनाए (Instagram, Twitter/X, Facebook)</li>
      `,
    "stage.company.title": "कंपनी — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement वह कंपनी है जहाँ मैंने इंटर्नशिप की।</p>
      <ul class="stage-facts">
        <li><b>क्षेत्र</b>: नेटवर्क आईटी उपकरणों की बिक्री</li>
        <li><b>स्थान</b>: नांत (Treillières) में 1 कार्यालय, बेज़िए में 1 कार्यालय</li>
        <li><b>कर्मचारियों की संख्या</b>: 2</li>
        <li><b>जिस प्रोजेक्ट पर हमने काम किया</b>:</li>
      </ul>
      `,
    "stage.work.title": "मैंने क्या किया",
    "stage.work.text": `
      <p>इंटर्नशिप में मैंने बैकएंड भाग पर काम किया (आरेख में पीले रंग वाला)। मैंने आपूर्तिकर्ताओं के API कॉल को हमारे API के अनुकूल बनाने के लिए मानकीकृत किया और उनसे बेचे जाने वाले उत्पादों की जानकारी निकालने के लिए API कॉल बनाए।</p>
      <p class="stage-techs"><b>उपयोग की गई तकनीकें</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "यहाँ फ़ोटो जोड़ें",
    "experience.internship.date": "[इंटर्नशिप की तारीखें]",
    "experience.internship.title": "बैकएंड डेवलपर इंटर्न — IP Développement",
    "experience.internship.list": `
        <li>आपूर्तिकर्ताओं के API कॉल को हमारे API के अनुकूल मानकीकृत करना</li>
        <li>बेचे जाने वाले उत्पादों की जानकारी के लिए API कॉल बनाना</li>
        <li>तकनीकें: Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "इंटर्नशिप का विवरण देखें →",
    "projects.hero.title": "प्रोजेक्ट",
    "projects.section.title": "आईटी प्रोजेक्ट",
    "projects.btn.skills": "कौशल",
    "projects.btn.close": "वापस",
    "projects.empty.hint": "बॉक्स में किसी<br>प्रोजेक्ट पर क्लिक करें →",
    "projects.count.suffix": "प्रोजेक्ट",
    "projects.link.pending": "लिंक जल्द आएगा",
    "projects.link.view": "प्रोजेक्ट देखें",
    "projects.data.label": "प्रोजेक्ट विवरण",
    "projects.filter.all": "सभी",
    "certs.section.title": "मेरे प्रमाणपत्र",
    "certs.empty.hint": "बॉक्स में किसी<br>प्रमाणपत्र पर क्लिक करें →",
    "certs.count.suffix": "प्रमाणपत्र",
    "certs.data.label": "विवरण",
    "certs.link.pending": "लिंक जल्द आएगा",
    "certs.link.view": "प्रमाणपत्र देखें",
    "cv.section.title": "सीवी",
    "cv.intro": "मेरा पूरा सफ़र, कौशल और संपर्क जानकारी मेरे सीवी में है।",
    "cv.download.button": "सीवी डाउनलोड करें",
    "cv.item.formation.label": "शिक्षा",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "कौशल",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "भाषाएँ",
    "cv.item.languages.value": "अंग्रेज़ी, जर्मन, ब्रेटन",
    "cv.item.passions.label": "रुचियाँ",
    "cv.item.passions.value": "फ़ुटबॉल, संगीत, ग्राफ़िक डिज़ाइन",
    "contact.section.title": "संपर्क",
    "contact.label.email": "ईमेल",
    "contact.label.location": "स्थान",
    "contact.value.location": "Nort-sur-Erdre, फ़्रांस",
  },

  ko: {
    "nav.home": "홈",
    "nav.profile": "프로필",
    "nav.skills": "기술",
    "nav.education": "학력",
    "nav.experience": "경험",
    "nav.internship": "인턴십",
    "nav.projects": "프로젝트",
    "nav.certifications": "자격증",
    "nav.cv": "이력서",
    "nav.contact": "연락처",
    "nav.menu": "메뉴",
    "theme.title": "테마",
    "theme.jeu-retro": "레트로 게임",
    "nav.close": "닫기",
    "status.home": "홈",
    "status.profile": "프로필",
    "status.skills": "기술",
    "status.education": "학력",
    "status.experience": "경험",
    "status.internship": "인턴십",
    "status.projects": "프로젝트",
    "status.certifications": "자격증",
    "status.cv": "이력서",
    "status.contact": "연락처",
    "footer.tagline": "Lucas Debruyne — Portfolio",
    "home.dialog.who": "LUCAS:",
    "home.intro": "BTS SIO SLAM 학생으로, 2027년 9월부터 소프트웨어 개발 분야의 일·학습 병행 자리를 찾고 있습니다.",
    "home.overview.title": "개요",
    "home.overview.body": "BTS SIO SLAM — Lycée Carcouet, Nantes<br>2027년 9월부터 일·학습 병행처 구직",
    "home.badge.python": "Python",
    "home.badge.web": "웹",
    "home.badge.unity": "Unity",
    "home.badge.music": "음악",
    "home.badge.football": "축구",
    "home.quick.profile.label": "프로필",
    "home.quick.skills.label": "기술",
    "home.quick.education.label": "학력",
    "home.quick.projects.label": "프로젝트",
    "home.quick.cv.label": "이력서",
    "home.quick.contact.label": "연락처",
    "home.quick.certs.label": "자격증",
    "home.quick.profile.desc": "간단한 자기소개",
    "home.quick.skills.desc": "기술과 언어",
    "home.quick.education.desc": "나의 학업 과정",
    "home.quick.projects.desc": "나의 기술 작업",
    "home.quick.certs.desc": "나의 모든 자격증",
    "home.quick.cv.desc": "PDF 다운로드",
    "home.quick.contact.desc": "나의 연락처",
    "about.section.title": "소개",
    "about.dialog.who": "소개:",
    "about.intro": "낭트 Carcouet 고등학교 BTS SIO 1학년, SLAM(소프트웨어 솔루션 및 업무용 애플리케이션) 전공입니다. 2027년 9월부터 소프트웨어 개발 분야의 일·학습 병행 자리를 찾고 있습니다.",
    "about.badge.foot": "축구",
    "about.badge.code": "코딩",
    "about.badge.music": "음악",
    "about.badge.design": "디자인",
    "skills.title.tech": "기술 역량",
    "skills.title.languages": "언어",
    "education.section.title": "여정 — 학력",
    "education.bts.date": "2025년 9월 — 2027년 6월",
    "education.bts.title": "BTS SIO SLAM — Lycée Carcouet, Nantes",
    "education.bts.list": `
        <li>웹·모바일 애플리케이션 개발 (HTML, CSS, JavaScript, PHP, Python…)</li>
        <li>데이터베이스 설계 및 유지보수 (MySQL, SQL Server)</li>
        <li>사용자 요구 분석 및 기술 문서 작성</li>
        <li>웹 프레임워크 Bootstrap 학습</li>
        <li>업무용 애플리케이션 구축, 테스트, 배포</li>
        <li>프로젝트: Unity 게임, C# 크랩스 주사위 게임, 사이클 대회 관리 웹사이트 (HTML/PHP/CSS)</li>
      `,
    "education.bac.date": "2022년 9월 — 2025년 7월",
    "education.bac.title": "프랑스 일반 바칼로레아 — Lycée Caroline Aigle, Nort-sur-Erdre",
    "education.bac.list": `
        <li>알고리즘과 프로그래밍의 탄탄한 기초 (주로 Python)</li>
        <li>프로그램 설계: 함수, 자료구조, 재귀</li>
        <li>컴퓨터 구조 이해 (네트워크, 시스템, 데이터베이스)</li>
        <li>수학적 추론, 논리, 통계 및 모델링</li>
        <li>프로젝트: 파리 지하철 경로 최적화 도구 (다익스트라 알고리즘), Python ‘Football Manager’ 스타일 게임, FIFA Ultimate Team 카드 생성기 (HTML/JS)</li>
      `,
    "experience.section.title": "동아리 활동",
    "experience.naohed.date": "2025년 1월 — 현재",
    "experience.naohed.title": "회장 겸 설립자, Nao'Hed (Nantes)",
    "experience.naohed.list": `
        <li>단체 웹페이지 개발 및 유지보수</li>
        <li>270개 이상의 비주얼 및 게시물 제작 (Instagram, Twitter/X, Facebook)</li>
      `,
    "stage.company.title": "회사 — IP DÉVELOPPEMENT",
    "stage.company.text": `
      <p>IP Développement는 제가 인턴십을 한 회사입니다.</p>
      <ul class="stage-facts">
        <li><b>업종</b>: 네트워크 IT 장비 판매</li>
        <li><b>위치</b>: 낭트(Treillières) 지점 1곳, 베지에 지점 1곳</li>
        <li><b>직원 수</b>: 2</li>
        <li><b>함께 작업한 프로젝트</b>:</li>
      </ul>
      `,
    "stage.work.title": "내가 한 일",
    "stage.work.text": `
      <p>인턴십 동안 백엔드 부분(도식의 노란색 부분)을 담당했습니다. 공급업체의 API 호출을 자사 API와 호환되도록 표준화하고, 공급업체를 통해 판매하는 제품 정보를 가져오는 API 호출을 구축했습니다.</p>
      <p class="stage-techs"><b>사용 기술</b>: <span class="tag">Postman</span> <span class="tag">Bruno</span> <span class="tag">PHP</span> <span class="tag">CURL</span></p>
      `,
    "stage.photo.hint": "여기에 사진 추가",
    "experience.internship.date": "[인턴십 기간]",
    "experience.internship.title": "백엔드 개발 인턴 — IP Développement",
    "experience.internship.list": `
        <li>공급업체 API 호출을 자사 API에 맞게 표준화</li>
        <li>판매 제품 정보를 가져오는 API 호출 구축</li>
        <li>기술: Postman, Bruno, PHP, CURL</li>
      `,
    "experience.internship.link": "인턴십 자세히 보기 →",
    "projects.hero.title": "프로젝트",
    "projects.section.title": "IT 프로젝트",
    "projects.btn.skills": "기술",
    "projects.btn.close": "뒤로",
    "projects.empty.hint": "박스에서 프로젝트를<br>클릭하세요 →",
    "projects.count.suffix": "개 프로젝트",
    "projects.link.pending": "링크 준비 중",
    "projects.link.view": "프로젝트 보기",
    "projects.data.label": "프로젝트 상세",
    "projects.filter.all": "전체",
    "certs.section.title": "나의 자격증",
    "certs.empty.hint": "박스에서 자격증을<br>클릭하세요 →",
    "certs.count.suffix": "개 자격증",
    "certs.data.label": "상세",
    "certs.link.pending": "링크 준비 중",
    "certs.link.view": "자격증 보기",
    "cv.section.title": "이력서",
    "cv.intro": "전체 경력, 기술, 연락처는 이력서에서 확인하세요.",
    "cv.download.button": "이력서 다운로드",
    "cv.item.formation.label": "학력",
    "cv.item.formation.value": "BTS SIO SLAM — Nantes",
    "cv.item.skills.label": "기술",
    "cv.item.skills.value": "Python, C#, Web, Unity…",
    "cv.item.languages.label": "언어",
    "cv.item.languages.value": "영어, 독일어, 브르타뉴어",
    "cv.item.passions.label": "취미",
    "cv.item.passions.value": "축구, 음악, 그래픽 디자인",
    "contact.section.title": "연락처",
    "contact.label.email": "이메일",
    "contact.label.location": "위치",
    "contact.value.location": "프랑스 Nort-sur-Erdre",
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
  { code: "zh", label: "中文" },
  { code: "ja", label: "日本語" },
  { code: "ru", label: "Русский" },
  { code: "hi", label: "हिन्दी" },
  { code: "ko", label: "한국어" },
];

/* =========================================================
   THÈMES
   Un thème = une entrée dans THEMES. Au choix :
   - changement léger (couleurs) : un bloc html[data-theme="<id>"] { … } dans styles.css (section 9)
   - changement radical (polices, mise en page, décor…) : une section dédiée dans
     styles.css, dont tous les sélecteurs commencent par html[data-theme="<id>"].
     L'attribut data-theme="<id>" est posé sur <html> pour viser les éléments.
     (Un fichier séparé reste possible via `css: "themes/<id>.css"`, mais tout
     est maintenant dans styles.css.)
   Champs : id (sans accent), name (affiché si pas de traduction),
   colors (3 pastilles du menu), css (facultatif).
   Traduction facultative : clé "theme.<id>" dans TRANSLATIONS.
   Le thème par défaut « jeu-retro » est le style d'origine : aucun CSS en plus.
   ========================================================= */
const THEMES = [
  { id: "jeu-retro", name: "Jeu rétro", colors: ["#1b1e3a", "#eab64d", "#4ba67a"] },
  { id: "cyberpunk-2077", name: "Cyberpunk 2077", colors: ["#050504", "#fcee0a", "#00f0ff"] },
];
const DEFAULT_THEME = "jeu-retro";

// Repli en mémoire si localStorage est bloqué (comme pour la langue)
let memoryTheme = null;

function themeFromUrl(){
  try {
    const v = new URLSearchParams(location.search).get('theme');
    return THEMES.some(th => th.id === v) ? v : null;
  } catch (e) { return null; }
}

// Priorité : choix fait sur cette page > ?theme= dans l'adresse > localStorage > thème d'origine
function getTheme(){
  let id = memoryTheme || themeFromUrl();
  if (!id) { try { id = localStorage.getItem('site-theme'); } catch (e) {} }
  return THEMES.some(th => th.id === id) ? id : DEFAULT_THEME;
}

function setThemeStorage(id){
  memoryTheme = id;
  try { localStorage.setItem('site-theme', id); } catch (e) {}
}

function applyTheme(){
  const id = getTheme();
  const root = document.documentElement;
  if (id === DEFAULT_THEME) root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', id);
  loadThemeCss(id);
}

// Feuille de style propre au thème (facultative) : ajoutée, changée ou retirée selon le thème
function loadThemeCss(id){
  const th = THEMES.find(x => x.id === id);
  const href = th && th.css;
  let link = document.getElementById('theme-css');
  if (!href) { if (link) link.remove(); return; }
  if (!link) {
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.id = 'theme-css';
    document.head.appendChild(link);
  }
  if (link.getAttribute('href') !== href) link.setAttribute('href', href);
}

// Appliqué tout de suite, avant le premier affichage, pour éviter un flash du mauvais thème
applyTheme();

function themeLabel(th){
  const dict = TRANSLATIONS[getLang()] || {};
  return dict['theme.' + th.id] || th.name;
}

function themeSwatchHTML(th){
  return '<span class="theme-swatch" aria-hidden="true">' +
    th.colors.map(c => `<i style="background:${c}"></i>`).join('') + '</span>';
}

function openThemeMenu(){
  const menu = document.getElementById('theme-menu');
  const btn = document.getElementById('theme-btn');
  if (!menu) return;
  menu.removeAttribute('hidden');
  if (btn) btn.setAttribute('aria-expanded', 'true');
}

function closeThemeMenu(){
  const menu = document.getElementById('theme-menu');
  const btn = document.getElementById('theme-btn');
  if (!menu) return;
  menu.setAttribute('hidden', '');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// Le bouton est créé ici : rien à modifier dans les fichiers HTML
function buildThemeSwitcher(){
  const bar = document.querySelector('.status-right');
  if (!bar || document.getElementById('theme-btn')) return;
  const wrap = document.createElement('div');
  wrap.className = 'theme-switch';
  wrap.innerHTML =
    '<button class="theme-btn" id="theme-btn" type="button" aria-haspopup="true" aria-expanded="false">' +
      '<span id="theme-btn-swatch"></span><span id="theme-btn-label"></span>' +
    '</button>' +
    '<ul class="theme-menu" id="theme-menu" hidden></ul>';
  bar.insertBefore(wrap, bar.querySelector('.lang-switch'));
}

// Met à jour le bouton et reconstruit le menu (noms dans la langue courante, thème actif)
function updateThemeSwitcherUI(){
  const btn = document.getElementById('theme-btn');
  const menu = document.getElementById('theme-menu');
  if (!btn || !menu) return;
  const current = getTheme();
  const cur = THEMES.find(th => th.id === current) || THEMES[0];
  const title = t('theme.title') || 'THEME';
  document.getElementById('theme-btn-swatch').innerHTML = themeSwatchHTML(cur);
  document.getElementById('theme-btn-label').textContent = title;
  btn.setAttribute('title', title + ' : ' + themeLabel(cur));
  btn.setAttribute('aria-label', title + ' : ' + themeLabel(cur));
  menu.innerHTML = '<li class="theme-menu-title" aria-hidden="true">' + title + '</li>' +
    THEMES.map(th => `
      <li><button type="button" data-theme="${th.id}" aria-pressed="${th.id === current}"${th.id === current ? ' class="active"' : ''}>
        ${themeSwatchHTML(th)}
        <span class="theme-name">${themeLabel(th)}</span>
      </button></li>`).join('');
}

function setTheme(id){
  if (!THEMES.some(th => th.id === id)) return;
  setThemeStorage(id);
  // Met à jour ?theme= dans l'adresse, comme pour la langue
  try {
    const url = new URL(location.href);
    if (url.searchParams.has('lang') || url.searchParams.has('theme')) {
      if (id === DEFAULT_THEME) url.searchParams.delete('theme');
      else url.searchParams.set('theme', id);
      history.replaceState(null, '', url);
    }
  } catch (e) {}
  applyTheme();
  decorateLinks();
  updateThemeSwitcherUI();
  closeThemeMenu();
}

function initThemeSwitcher(){
  buildThemeSwitcher();
  const btn = document.getElementById('theme-btn');
  const menu = document.getElementById('theme-menu');
  if (!btn || !menu) return;
  updateThemeSwitcherUI();
  const options = () => Array.from(menu.querySelectorAll('button[data-theme]'));

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (menu.hasAttribute('hidden')) {
      closeLangMenu();
      const gameMenu = document.getElementById('ingame-menu');
      if (gameMenu) gameMenu.setAttribute('hidden', '');
      document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'false');
      openThemeMenu();
      (menu.querySelector('button.active') || options()[0])?.focus();
    } else closeThemeMenu();
  });

  menu.addEventListener('click', (e) => {
    e.stopPropagation();
    const b = e.target.closest('button[data-theme]');
    if (!b) return;
    setTheme(b.getAttribute('data-theme'));
    btn.focus();
  });

  menu.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const list = options();
    const step = e.key === 'ArrowDown' ? 1 : -1;
    list[(list.indexOf(document.activeElement) + step + list.length) % list.length].focus();
  });

  document.addEventListener('click', () => closeThemeMenu());
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || menu.hasAttribute('hidden')) return;
    closeThemeMenu();
    btn.focus();
  });
}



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
    ".###..###.",
    "####..####",
    "#..####..#",
    "#.#.##.#.#",
    "#.#.##.#.#",
    "#..####..#",
    "####..####",
    ".###..###.",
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

// Ajoute ?lang=xx (et &theme=xx si thème non standard) à tous les liens internes (.html)
function decorateLinks(){
  const lang = getLang();
  const theme = getTheme();
  const themeParam = theme === DEFAULT_THEME ? '' : '&theme=' + theme;
  document.querySelectorAll('a[href]').forEach(a => {
    if (!a.dataset.baseHref) {
      const href = a.getAttribute('href');
      if (!/^(?![a-z][a-z0-9+.-]*:|#)[^?#]*\.html$/i.test(href)) return;
      a.dataset.baseHref = href;
    }
    a.setAttribute('href', a.dataset.baseHref + '?lang=' + lang + themeParam);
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
  updateThemeSwitcherUI();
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
  zh: [[0,0,12,8,'#d64545'],[2,1,2,2,'#f0c23c'],[5,0,1,1,'#f0c23c'],[6,1,1,1,'#f0c23c'],[6,3,1,1,'#f0c23c'],[5,4,1,1,'#f0c23c']],
  ja: [[0,0,12,8,'#f6f3e6'],[5,1,2,6,'#c8372d'],[4,2,4,4,'#c8372d']],
  ru: [[0,0,12,3,'#f6f3e6'],[0,3,12,2,'#2b4c9b'],[0,5,12,3,'#d64545']],
  hi: [[0,0,12,3,'#e08a3c'],[0,3,12,2,'#f6f3e6'],[0,5,12,3,'#2f7d46'],[5,3,2,2,'#2b4c9b']],
  ko: [[0,0,12,8,'#f6f3e6'],[5,2,2,1,'#c8372d'],[4,3,4,1,'#c8372d'],[4,4,4,1,'#2b4c9b'],[5,5,2,1,'#2b4c9b'],[1,1,2,1,'#222222'],[9,1,2,1,'#222222'],[1,6,2,1,'#222222'],[9,6,2,1,'#222222']],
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
      closeThemeMenu();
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

// Couleurs des pages (voir styles.css), réutilisées pour les jauges et les étiquettes
const SKILL_COLORS = [
  'var(--c-education)', 'var(--c-skills)', 'var(--c-experience)', 'var(--c-projects)', 'var(--c-profile)',
  'var(--c-stage)', 'var(--c-certs)', 'var(--c-cv)', 'var(--c-contact)',
];

// Une même étiquette garde la même couleur partout sur le site
function tagColor(tag){
  let h = 0;
  for (const ch of tag) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return SKILL_COLORS[h % SKILL_COLORS.length];
}

function tagHTML(tag){
  return `<span class="tag tag-c" style="--c:${tagColor(tag)}">${tag}</span>`;
}

function renderSkills(){
  const lang = getLang();
  const skillsList = document.getElementById('skills-list');
  if (skillsList){
    skillsList.innerHTML = '';
    SKILLS.forEach((s, i) => {
      const row = document.createElement('div');
      row.className = 'stat-row';
      row.style.setProperty('--c', SKILL_COLORS[i % SKILL_COLORS.length]);
      row.innerHTML = `
        <div class="stat-label"><span>${s.name}</span><span>${s.level}/5</span></div>
        <div class="meter" role="img" aria-label="${s.name} : ${s.level}/5"><div class="meter-fill" style="--w:${s.level / 5 * 100}%"></div></div>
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

// Pictogramme pixel original pour chaque projet (la teinte change d'un projet à l'autre)
function projectIconSVG(hue){
  const body = `hsl(${hue}, 55%, 60%)`;
  const dark = `hsl(${hue}, 55%, 35%)`;
  const light = `hsl(${hue}, 70%, 88%)`;
  // sprite 20x20 : même taille de pixel que les icônes
  return `<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><path fill="${dark}" d="M4 2h2v2h-2zM14 2h2v2h-2zM9 4h1v1h-1zM4 4h1v2h-1zM15 4h1v2h-1zM9 5h2v1h-2zM4 6h2v1h-2zM14 6h2v1h-2zM14 8h1v3h-1zM3 11h2v1h-2zM14 11h3v1h-3zM14 12h1v1h-1zM7 15h2v1h-2zM11 15h3v2h-3zM6 16h3v1h-3z"/><path fill="${light}" d="M10 4h1v1h-1zM5 4h1v2h-1zM14 4h1v2h-1zM6 7h1v3h-1zM8 10h1v1h-1zM11 10h1v1h-1zM7 11h6v2h-6zM8 13h4v1h-4zM6 15h1v1h-1z"/><path fill="${body}" d="M7 6h6v1h-6zM7 7h7v1h-7zM8 8h4v2h-4zM13 8h1v2h-1zM3 8h3v3h-3zM15 8h2v3h-2zM7 10h1v1h-1zM12 10h1v1h-1zM5 11h2v2h-2zM13 11h1v2h-1zM6 13h2v1h-2zM12 13h2v1h-2zM7 14h6v1h-6z"/><path fill="#20202a" d="M4 1h2v1h-2zM14 1h2v1h-2zM9 3h2v1h-2zM6 2h1v3h-1zM13 2h1v3h-1zM8 4h1v1h-1zM11 4h1v1h-1zM6 5h3v1h-3zM11 5h3v1h-3zM3 2h1v5h-1zM16 2h1v5h-1zM6 6h1v1h-1zM13 6h1v1h-1zM3 7h3v1h-3zM14 7h3v1h-3zM7 8h1v2h-1zM12 8h1v2h-1zM9 10h2v1h-2zM2 8h1v4h-1zM17 8h1v4h-1zM3 12h2v1h-2zM15 12h2v1h-2zM5 13h1v1h-1zM14 13h1v1h-1zM6 14h1v1h-1zM13 14h1v1h-1zM5 15h1v2h-1zM9 15h2v2h-2zM14 15h1v2h-1zM6 17h3v1h-3zM11 17h3v1h-3z"/><path fill="#f0a58a" d="M6 10h1v1h-1zM13 10h1v1h-1z"/></svg>`;
}

// Médaille pixel pour les certifications (même principe que projectIconSVG)
function badgeSVG(hue){
  const body = `hsl(${hue}, 55%, 60%)`;
  const dark = `hsl(${hue}, 55%, 35%)`;
  const light = `hsl(${hue}, 70%, 88%)`;
  // sprite 20x20 : même taille de pixel que les icônes
  return `<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><path fill="${dark}" d="M6 2h8v1h-8zM5 3h2v1h-2zM13 3h2v1h-2zM4 4h2v1h-2zM14 4h2v1h-2zM4 5h1v1h-1zM15 5h1v1h-1zM13 8h1v1h-1zM3 6h1v5h-1zM16 6h1v5h-1zM4 11h1v1h-1zM9 11h2v1h-2zM15 11h1v1h-1zM12 9h1v4h-1zM4 12h2v1h-2zM8 12h1v1h-1zM14 12h2v1h-2zM5 13h2v1h-2zM13 13h2v1h-2zM6 14h8v1h-8zM6 15h1v2h-1zM13 15h1v2h-1zM6 17h2v1h-2zM12 17h2v1h-2zM9 15h2v4h-2zM6 18h1v1h-1zM13 18h1v1h-1z"/><path fill="${body}" d="M8 3h5v1h-5zM7 4h7v1h-7zM11 5h4v1h-4zM6 5h3v2h-3zM4 6h1v1h-1zM11 6h5v1h-5zM4 7h2v1h-2zM14 7h2v2h-2zM4 8h3v1h-3zM4 9h4v2h-4zM13 9h3v2h-3zM5 11h3v1h-3zM13 11h2v1h-2zM6 12h2v1h-2zM9 12h3v1h-3zM13 12h1v1h-1zM7 13h6v1h-6zM7 15h2v2h-2zM11 15h2v2h-2zM8 17h1v1h-1zM11 17h1v1h-1z"/><path fill="${light}" d="M7 3h1v1h-1zM6 4h1v1h-1zM5 5h1v2h-1zM9 5h2v2h-2zM6 7h8v1h-8zM7 8h6v1h-6zM8 9h4v2h-4zM8 11h1v1h-1zM11 11h1v1h-1z"/><path fill="#20202a" d="M6 1h8v1h-8zM5 2h1v1h-1zM14 2h1v1h-1zM4 3h1v1h-1zM15 3h1v1h-1zM3 4h1v2h-1zM16 4h1v2h-1zM2 6h1v5h-1zM17 6h1v5h-1zM3 11h1v2h-1zM16 11h1v2h-1zM4 13h1v1h-1zM15 13h1v1h-1zM5 14h1v5h-1zM14 14h1v5h-1zM7 18h2v1h-2zM11 18h2v1h-2zM6 19h1v1h-1zM9 19h2v1h-2zM13 19h1v1h-1z"/></svg>`;
}

let activeProjectIndex = 0;
let activeTagFilter = 'all';

function renderProjects(){
  const lang = getLang();
  const isCerts = document.body.dataset.collection === 'certifications';
  const ITEMS = isCerts ? CERTIFICATIONS : PROJECTS;
  const K = isCerts ? 'certs' : 'projects';
  const iconSVG = isCerts ? badgeSVG : projectIconSVG;
  const boxGrid = document.getElementById('box-grid');
  const previewEl = document.getElementById('vault-preview');
  const detailsEl = document.getElementById('vault-details');
  const filtersEl = document.getElementById('vault-filters');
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
    allBtn.className = 'vault-filter-btn' + (activeTagFilter === 'all' ? ' active' : '');
    allBtn.textContent = t('projects.filter.all');
    allBtn.setAttribute('aria-pressed', activeTagFilter === 'all');
    allBtn.addEventListener('click', () => { activeTagFilter = 'all'; renderProjects(); });
    filtersEl.appendChild(allBtn);

    allTags.forEach(tag => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vault-filter-btn' + (activeTagFilter === tag ? ' active' : '');
      btn.textContent = tag;
      btn.setAttribute('aria-pressed', activeTagFilter === tag);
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
    const external = p.link.startsWith('http') || p.link.endsWith('.pdf');
    // Tant qu'il n'y a pas de lien, on affiche une pastille grisée plutôt qu'un lien qui ne mène nulle part
    const linkHTML = p.link === '#'
      ? `<span class="proj-link is-pending" aria-disabled="true">${t(K + '.link.pending')}</span>`
      : `<a class="proj-link" href="${p.link}"${external ? ' target="_blank" rel="noopener"' : ''}>${t(K + '.link.view')}</a>`;
    detailsEl.innerHTML = `
      <h4>${t(K + '.data.label')}</h4>
      <div class="proj-desc">${loc.desc}</div>
      <div class="proj-tags">${loc.tags.map(tagHTML).join('')}</div>
      ${linkHTML}
    `;
    decorateLinks();
  }

  const slotByIndex = {};
  ITEMS.forEach((p, i) => {
    if (!visibleIndices.includes(i)) return;
    const hue = Math.round((360 / ITEMS.length) * i);
    const loc = p[lang] || p.fr;
    const slot = document.createElement('button'); // un vrai bouton : accessible au clavier
    slot.type = 'button';
    slot.className = 'box-slot';
    slot.innerHTML = iconSVG(hue);
    slot.title = loc.name;
    slot.setAttribute('aria-label', loc.name);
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
    closeThemeMenu();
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
    const urlTheme = themeFromUrl();
    if (urlTheme) setThemeStorage(urlTheme);
    applyTheme();
    // Chaque étape est isolée : si l'une échoue, les autres fonctionnent quand même
    [applyTranslations, renderSkills, renderProjects, renderIcons, initLangSwitcher, initThemeSwitcher, initMenuToggle, restartHomeIntro]
      .forEach(step => {
        try { step(); } catch (e) { console.error('[portfolio] ' + step.name + ' a échoué :', e); }
      });
  });
})();
