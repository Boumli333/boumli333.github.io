// Page OpenClassrooms. Réutilise script.js (getLang, t, onReady, badgeSVG, decorateLinks)
// et tryhackme-v3.js (THM_TEXT, THM_SKILLS, THM_LEVELS : blocs et compétences du BTS SIO, déjà traduits).

// Cours suivis (même ordre que OC_TXT). level : 1 = Facile, 2 = Moyenne. ch : chapitres (12 langues), facultatif.
const OC_COURSES = [
  { url: "https://openclassrooms.edu/fr/courses/1603881-creez-votre-site-web-avec-html5-et-css3", hours: 15, level: 1,
    ch: {
      fr: [
        ["Comprenez la différence entre HTML et CSS", "Créez votre première page web en HTML", "Organisez votre texte", "Créez un lien hypertexte en HTML", "Insérez des images"],
        ["Intégrez le CSS dans la page HTML", "Changez l'apparence du texte", "Ajoutez de la couleur et un fond", "Créez des bordures et des ombres", "Créez des apparences dynamiques"],
        ["Structurez votre page", "Découvrez le modèle des boîtes", "Faites votre mise en page avec Flexbox", "Découvrez les bases de CSS Grids", "Abordez d'autres techniques de mise en page"],
        ["Ajoutez des tableaux", "Créez des formulaires", "Finalisez un formulaire et ajoutez un bouton d'envoi", "Utilisez le responsive design avec les Media Queries", "Allez plus loin"],
      ],
      en: [
        ["Understand the difference between HTML and CSS", "Create your first web page in HTML", "Organize your text", "Create a hyperlink in HTML", "Insert images"],
        ["Add CSS to the HTML page", "Change the appearance of text", "Add color and a background", "Create borders and shadows", "Create dynamic appearances"],
        ["Structure your page", "Discover the box model", "Lay out your page with Flexbox", "Discover the basics of CSS Grids", "Explore other layout techniques"],
        ["Add tables", "Create forms", "Finalize a form and add a submit button", "Use responsive design with Media Queries", "Go further"],
      ],
      es: [
        ["Comprende la diferencia entre HTML y CSS", "Crea tu primera página web en HTML", "Organiza tu texto", "Crea un hipervínculo en HTML", "Inserta imágenes"],
        ["Integra el CSS en la página HTML", "Cambia la apariencia del texto", "Añade color y un fondo", "Crea bordes y sombras", "Crea apariencias dinámicas"],
        ["Estructura tu página", "Descubre el modelo de caja", "Maqueta tu página con Flexbox", "Descubre los fundamentos de CSS Grid", "Explora otras técnicas de maquetación"],
        ["Añade tablas", "Crea formularios", "Finaliza un formulario y añade un botón de envío", "Usa el diseño adaptable con Media Queries", "Ve más allá"],
      ],
      de: [
        ["Den Unterschied zwischen HTML und CSS verstehen", "Deine erste Webseite in HTML erstellen", "Deinen Text gliedern", "Einen Hyperlink in HTML erstellen", "Bilder einfügen"],
        ["CSS in die HTML-Seite einbinden", "Das Aussehen von Text ändern", "Farbe und Hintergrund hinzufügen", "Rahmen und Schatten erstellen", "Dynamische Darstellungen erstellen"],
        ["Deine Seite strukturieren", "Das Box-Modell kennenlernen", "Deine Seite mit Flexbox gestalten", "Die Grundlagen von CSS Grid kennenlernen", "Weitere Layout-Techniken erkunden"],
        ["Tabellen hinzufügen", "Formulare erstellen", "Ein Formular fertigstellen und eine Senden-Schaltfläche hinzufügen", "Responsive Design mit Media Queries nutzen", "Noch weiter gehen"],
      ],
      pt: [
        ["Compreenda a diferença entre HTML e CSS", "Crie a sua primeira página web em HTML", "Organize o seu texto", "Crie um hiperlink em HTML", "Insira imagens"],
        ["Integre o CSS na página HTML", "Altere a aparência do texto", "Adicione cor e um fundo", "Crie bordas e sombras", "Crie aparências dinâmicas"],
        ["Estruture a sua página", "Descubra o modelo de caixas", "Faça o layout da sua página com Flexbox", "Descubra os fundamentos do CSS Grid", "Explore outras técnicas de layout"],
        ["Adicione tabelas", "Crie formulários", "Finalize um formulário e adicione um botão de envio", "Use o design responsivo com Media Queries", "Vá mais longe"],
      ],
      it: [
        ["Comprendi la differenza tra HTML e CSS", "Crea la tua prima pagina web in HTML", "Organizza il tuo testo", "Crea un collegamento ipertestuale in HTML", "Inserisci immagini"],
        ["Integra il CSS nella pagina HTML", "Cambia l’aspetto del testo", "Aggiungi colore e uno sfondo", "Crea bordi e ombre", "Crea aspetti dinamici"],
        ["Struttura la tua pagina", "Scopri il box model", "Imposta il layout con Flexbox", "Scopri le basi di CSS Grid", "Esplora altre tecniche di layout"],
        ["Aggiungi tabelle", "Crea moduli", "Finalizza un modulo e aggiungi un pulsante di invio", "Usa il responsive design con le Media Queries", "Vai oltre"],
      ],
      nl: [
        ["Begrijp het verschil tussen HTML en CSS", "Maak je eerste webpagina in HTML", "Organiseer je tekst", "Maak een hyperlink in HTML", "Voeg afbeeldingen in"],
        ["Voeg CSS toe aan de HTML-pagina", "Verander het uiterlijk van tekst", "Voeg kleur en een achtergrond toe", "Maak randen en schaduwen", "Maak dynamische weergaven"],
        ["Structureer je pagina", "Ontdek het boxmodel", "Maak je opmaak met Flexbox", "Ontdek de basis van CSS Grid", "Verken andere opmaaktechnieken"],
        ["Voeg tabellen toe", "Maak formulieren", "Werk een formulier af en voeg een verzendknop toe", "Gebruik responsive design met Media Queries", "Ga verder"],
      ],
      zh: [
        ["理解 HTML 与 CSS 的区别", "用 HTML 创建你的第一个网页", "组织你的文本", "用 HTML 创建超链接", "插入图片"],
        ["将 CSS 集成到 HTML 页面中", "改变文本的外观", "添加颜色和背景", "创建边框和阴影", "创建动态效果"],
        ["构建页面结构", "了解盒模型", "用 Flexbox 进行页面布局", "了解 CSS Grid 的基础", "探索其他布局技术"],
        ["添加表格", "创建表单", "完成表单并添加提交按钮", "通过 Media Queries 实现响应式设计", "更进一步"],
      ],
      ja: [
        ["HTMLとCSSの違いを理解する", "HTMLで最初のウェブページを作る", "テキストを整理する", "HTMLでハイパーリンクを作る", "画像を挿入する"],
        ["CSSをHTMLページに組み込む", "テキストの見た目を変える", "色と背景を追加する", "枠線と影を作る", "動的な見た目を作る"],
        ["ページを構造化する", "ボックスモデルを知る", "Flexboxでページをレイアウトする", "CSS Gridの基本を知る", "その他のレイアウト手法を探る"],
        ["表を追加する", "フォームを作る", "フォームを仕上げて送信ボタンを追加する", "メディアクエリでレスポンシブデザインを使う", "さらに先へ進む"],
      ],
      ru: [
        ["Поймите разницу между HTML и CSS", "Создайте свою первую веб-страницу на HTML", "Организуйте текст", "Создайте гиперссылку в HTML", "Вставьте изображения"],
        ["Подключите CSS к HTML-странице", "Измените внешний вид текста", "Добавьте цвет и фон", "Создайте границы и тени", "Создайте динамические эффекты"],
        ["Структурируйте страницу", "Познакомьтесь с блочной моделью", "Выполните вёрстку с помощью Flexbox", "Познакомьтесь с основами CSS Grid", "Изучите другие приёмы вёрстки"],
        ["Добавьте таблицы", "Создайте формы", "Доработайте форму и добавьте кнопку отправки", "Используйте адаптивный дизайн с Media Queries", "Идите дальше"],
      ],
      hi: [
        ["HTML और CSS के बीच का अंतर समझें", "HTML में अपना पहला वेब पेज बनाएँ", "अपने टेक्स्ट को व्यवस्थित करें", "HTML में हाइपरलिंक बनाएँ", "चित्र जोड़ें"],
        ["CSS को HTML पेज में जोड़ें", "टेक्स्ट का रूप बदलें", "रंग और पृष्ठभूमि जोड़ें", "बॉर्डर और छाया बनाएँ", "गतिशील रूप बनाएँ"],
        ["अपने पेज को संरचित करें", "बॉक्स मॉडल को जानें", "Flexbox से अपना लेआउट बनाएँ", "CSS Grid की बुनियादी बातें जानें", "लेआउट की अन्य तकनीकें खोजें"],
        ["तालिकाएँ जोड़ें", "फ़ॉर्म बनाएँ", "फ़ॉर्म पूरा करें और सबमिट बटन जोड़ें", "Media Queries से रेस्पॉन्सिव डिज़ाइन अपनाएँ", "और आगे बढ़ें"],
      ],
      ko: [
        ["HTML과 CSS의 차이 이해하기", "HTML로 첫 웹 페이지 만들기", "텍스트 구성하기", "HTML로 하이퍼링크 만들기", "이미지 삽입하기"],
        ["CSS를 HTML 페이지에 적용하기", "텍스트 모양 바꾸기", "색상과 배경 추가하기", "테두리와 그림자 만들기", "동적인 모양 만들기"],
        ["페이지 구조 잡기", "박스 모델 알아보기", "Flexbox로 페이지 레이아웃하기", "CSS Grid 기초 알아보기", "다른 레이아웃 기법 살펴보기"],
        ["표 추가하기", "양식 만들기", "양식을 마무리하고 전송 버튼 추가하기", "미디어 쿼리로 반응형 디자인 사용하기", "더 나아가기"],
      ],
    } },
  { url: "https://openclassrooms.edu/fr/courses/4087076-testez-fonctionnellement-votre-application-php-symfony", hours: 6, level: 2,
    ch: {
      fr: [["Découvrez le principe d’un test fonctionnel", "Implémentez vos premiers tests fonctionnels", "Interagissez avec votre application lors des tests", "Testez votre application avec d’autres librairies"]],
      en: [["Discover the principle of a functional test", "Implement your first functional tests", "Interact with your application during tests", "Test your application with other libraries"]],
      es: [["Descubre el principio de una prueba funcional", "Implementa tus primeras pruebas funcionales", "Interactúa con tu aplicación durante las pruebas", "Prueba tu aplicación con otras bibliotecas"]],
      de: [["Das Prinzip eines Funktionstests kennenlernen", "Deine ersten Funktionstests umsetzen", "Während der Tests mit deiner Anwendung interagieren", "Deine Anwendung mit weiteren Bibliotheken testen"]],
      pt: [["Descubra o princípio de um teste funcional", "Implemente os seus primeiros testes funcionais", "Interaja com a sua aplicação durante os testes", "Teste a sua aplicação com outras bibliotecas"]],
      it: [["Scopri il principio di un test funzionale", "Implementa i tuoi primi test funzionali", "Interagisci con la tua applicazione durante i test", "Testa la tua applicazione con altre librerie"]],
      nl: [["Ontdek het principe van een functionele test", "Voer je eerste functionele tests uit", "Interacteer met je applicatie tijdens de tests", "Test je applicatie met andere bibliotheken"]],
      zh: [["了解功能测试的原理", "实现你的第一批功能测试", "在测试中与应用交互", "用其他库测试你的应用"]],
      ja: [["機能テストの原理を知る", "最初の機能テストを実装する", "テスト中にアプリケーションを操作する", "他のライブラリでアプリケーションをテストする"]],
      ru: [["Узнайте принцип функционального теста", "Реализуйте первые функциональные тесты", "Взаимодействуйте с приложением во время тестов", "Тестируйте приложение с помощью других библиотек"]],
      hi: [["फ़ंक्शनल टेस्ट का सिद्धांत जानें", "अपने पहले फ़ंक्शनल टेस्ट लागू करें", "टेस्ट के दौरान अपने एप्लिकेशन से इंटरैक्ट करें", "अन्य लाइब्रेरी से अपने एप्लिकेशन को टेस्ट करें"]],
      ko: [["기능 테스트의 원리 알아보기", "첫 기능 테스트 구현하기", "테스트 중 애플리케이션과 상호작용하기", "다른 라이브러리로 애플리케이션 테스트하기"]],
    } },
  { url: "https://openclassrooms.edu/fr/courses/7818671-requetez-une-base-de-donnees-avec-sql", hours: 12, level: 2 },
  { url: "https://openclassrooms.edu/fr/courses/6836021-exercez-votre-esprit-critique", hours: 6, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/8266636-creez-votre-premier-site-avec-wordpress-6", hours: 15, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/8204091-integrez-l-ia-generative-dans-votre-quotidien", hours: 2, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/3013891-ameliorez-l-impact-de-vos-presentations", hours: 6, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/3013856-decouvrez-les-fondamentaux-de-l-ux-design", hours: 4, level: 2 },
  { url: "https://openclassrooms.edu/fr/courses/7342806-creez-une-maquette-web-avec-figma", hours: 6, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/5561431-augmentez-votre-trafic-grace-au-referencement-naturel-seo", hours: 10, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/7882631-allez-plus-loin-avec-wordpress", hours: 10, level: 2 },
  { url: "https://openclassrooms.edu/fr/courses/6417031-objectif-ia-initiez-vous-a-l-intelligence-artificielle", hours: 6, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/7168336-maitrisez-les-fondamentaux-d-excel", hours: 6, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/7696886-apprenez-a-programmer-avec-javascript", hours: 12, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/7168871-apprenez-les-bases-du-langage-python", hours: 6, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/6944606-concevez-votre-reseau-tcp-ip", hours: 10, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/7139456-perfectionnez-vous-sur-excel", hours: 12, level: 2 },
  { url: "https://openclassrooms.edu/fr/courses/8383791-apprenez-a-programmer-en-java", hours: 10, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/19980-apprenez-a-programmer-en-c", hours: 10, level: 2 },
  { url: "https://openclassrooms.edu/fr/courses/3013816-initiez-vous-au-marketing-digital", hours: 10, level: 1 },
  { url: "https://openclassrooms.edu/fr/courses/5454886-creez-et-appliquez-une-charte-graphique", hours: 6, level: 2 },
  { url: "https://openclassrooms.edu/fr/courses/7170491-initiez-vous-a-linux", hours: 8, level: 1 },
];

// Textes : "titre § objectifs (|) § parties (|)", un élément par cours, dans l'ordre de OC_COURSES.
const OC_TXT = {
fr: [
"Créez votre site web avec HTML5 et CSS3§Maîtriser les bases de HTML5|Mettre en forme des pages web avec CSS3|Agencer le contenu de pages web|Utiliser des fonctionnalités avancées de HTML et CSS§Maîtrisez les bases de HTML5|Mettez en forme vos pages web avec CSS3|Agencez le contenu de vos pages|Utilisez des fonctionnalités avancées de HTML et CSS",
"Testez fonctionnellement votre application PHP Symfony§Implémenter des tests fonctionnels au travers des composants offerts par Symfony§Implémentez des tests fonctionnels",
"Requêtez une base de données avec SQL§S'initier à la modélisation relationnelle|Construire des requêtes SQL simples|Appliquer d'autres fonctionnalités à vos requêtes SQL§Initiez-vous à la modélisation relationnelle|Construisez des requêtes SQL simples|Appliquez d'autres fonctionnalités à vos requêtes SQL",
"Exercez votre esprit critique§Prendre conscience des biais cognitifs|Questionner des situations en faisant preuve d'esprit critique|Déjouer les pièges de l'argumentation§Prenez conscience des biais cognitifs|Questionnez les situations grâce à votre esprit critique|Déjouez les pièges de l'argumentation",
"Créez votre premier site avec WordPress 6§Découvrir WordPress et déployer votre site rapidement|Prendre en main l'administration de votre site WordPress|Choisir, installer et configurer les composants WordPress adaptés à votre projet|Personnaliser les contenus et le design de votre site WordPress|Finaliser et lancer votre site WordPress§Découvrez WordPress et posez les bases de votre site web|Prenez en main l'administration de votre site WordPress|Choisissez, installez et configurez les composants WordPress adaptés à votre projet|Personnalisez les contenus et le design de votre site WordPress|Finalisez et lancez votre site WordPress",
"Intégrez l'IA générative dans votre quotidien§Adopter la bonne posture face à l'IA§Adoptez la bonne posture face à l'IA",
"Améliorez l'impact de vos présentations§Mobiliser les bonnes pratiques du design visuel|S'entraîner au design de présentation§Mobilisez les bonnes pratiques du design visuel|Entraînez-vous au design de présentation",
"Découvrez les fondamentaux de l'UX design§Comprendre les enjeux de l'UX design|Concevoir pour les utilisateurs|Suivre un processus d'UX design§Comprenez les enjeux de l'UX design|Concevez pour les utilisateurs|Suivez le processus d'UX design",
"Créez une maquette web avec Figma§Structurer un wireframe sur papier|Construire un wireframe avec Figma|Créer une première maquette avec Figma§Structurez un wireframe sur papier|Construisez un wireframe avec Figma|Créez une première maquette avec Figma",
"Augmentez votre trafic grâce au référencement naturel (SEO)§Intégrer le SEO dans la stratégie marketing de votre organisation|Choisir les bons mots ou expressions-clés|Optimiser votre site web|Accélérer la remontée dans les résultats grâce aux backlinks|Mesurer l'impact de vos actions SEO§Intégrez le SEO dans la stratégie marketing de votre organisation|Choisissez les bons mots ou expressions-clés|Optimisez votre site web|Accélérez la remontée dans les résultats grâce aux backlinks|Mesurez l'impact de vos actions SEO",
"Allez plus loin avec WordPress§Installer un thème enfant|Enrichir un thème WordPress avec HTML, CSS et PHP|Débugger un site WordPress§Installez un thème enfant|Enrichissez un thème WordPress avec HTML, CSS et PHP|Débuggez un site WordPress",
"Objectif IA : initiez-vous à l'intelligence artificielle§Expliquer ce qu'est l'intelligence artificielle|Identifier les défis et les opportunités de l'intelligence artificielle|Décrire scientifiquement un projet d'intelligence artificielle et ses sous-disciplines§Découvrez ce qu'est l'intelligence artificielle|Identifiez les opportunités et les défis de l'intelligence artificielle|Entrez au cœur d'un projet d'intelligence artificielle|Pour conclure",
"Maîtrisez les fondamentaux d'Excel§Prendre en main votre fichier Excel|Mettre en page un fichier Excel|Manipuler des données sur Excel§Prenez en main votre fichier Excel|Travaillez sur votre fichier Excel|Manipulez des données sur Excel",
"Apprenez à programmer avec JavaScript§Manipuler des données avec JavaScript|Écrire un fichier JavaScript|Faire interagir JavaScript avec une page web|Créer un formulaire de saisie de données§Manipulez des données avec JavaScript|Écrivez votre premier fichier JavaScript|Faites interagir JavaScript avec une page web|Créez un formulaire de saisie de données",
"Apprenez les bases du langage Python§Créer des données avec Python|Gérer la logique de programmation dans Python|Extraire des données du web avec Python et certains de ses packages§Créez des données avec Python|Gérez la logique du programme dans Python|Extrayez des données du web avec les packages Python",
"Concevez votre réseau TCP/IP§Créer l'architecture physique de votre réseau informatique|Configurer votre réseau pour assurer la communication|Optimiser votre réseau informatique en ajoutant des services§Créez l'architecture physique de votre réseau|Configurez votre réseau pour assurer la communication|Optimisez votre réseau en ajoutant des services",
"Perfectionnez-vous sur Excel§Créer un tableau de données sur Excel|Réaliser un tableau de bord sur Excel|Traiter les données d'un tableau de bord§Créez un tableau de données sur Excel|Réalisez votre tableau de bord|Traitez les données de votre tableau de bord",
"Apprenez à programmer en Java§Maîtriser les bases de Java|Prendre en main la programmation orientée objet|Approfondir sa maîtrise de Java§Maîtrisez les bases de Java|Prenez en main la programmation orientée objet|Approfondissez votre maîtrise de Java",
"Apprenez à programmer en C§Créer un programme en C qui compile|Créer des algorithmes simples en C|Utiliser des pointeurs§Faites vos premiers pas avec le langage C|Organisez votre code grâce aux conditions, boucles et fonctions|Utilisez les pointeurs et manipulez les tableaux|Allez plus loin pour programmer comme un pro|Bonus : structurez vos données",
"Initiez-vous au marketing digital§Expliquer l'intérêt du marketing digital et ses champs d'action|Concevoir un plan marketing opérationnel|Mesurer l'efficacité des actions marketing avec les indicateurs de performances§Découvrez l'intérêt du marketing digital et ses champs d'action|Créez un plan marketing pour atteindre vos objectifs|Mesurez l'efficacité de vos actions marketing avec les indicateurs de performances",
"Créez et appliquez une charte graphique§Comprendre l'utilité d'une charte graphique|Appliquer une charte graphique à différents supports|Entretenir une charte graphique§Maîtrisez les enjeux d'une charte graphique|Créez une charte graphique|Utilisez une charte graphique dans le temps",
"Initiez-vous à Linux§Décrire le fonctionnement d'un système d'exploitation Linux|Exécuter des commandes dans la console§Faites vos premiers pas sur Linux|Exploitez Linux en tant que poste de travail|Utilisez Linux dans votre activité professionnelle",
],
en: [
"Build your website with HTML5 and CSS3§Master the basics of HTML5|Style web pages with CSS3|Lay out web page content|Use advanced HTML and CSS features§Master the basics of HTML5|Style your web pages with CSS3|Lay out your page content|Use advanced HTML and CSS features",
"Functionally test your PHP Symfony application§Implement functional tests with the components provided by Symfony§Implement functional tests",
"Query a database with SQL§Get started with relational modeling|Build simple SQL queries|Apply other features to your SQL queries§Get started with relational modeling|Build simple SQL queries|Apply other features to your SQL queries",
"Exercise your critical thinking§Become aware of cognitive biases|Question situations with critical thinking|Defuse the traps of argumentation§Become aware of cognitive biases|Question situations with your critical thinking|Defuse the traps of argumentation",
"Create your first site with WordPress 6§Discover WordPress and deploy your site quickly|Get to grips with your WordPress site administration|Choose, install and configure the WordPress components suited to your project|Customize the content and design of your WordPress site|Finalize and launch your WordPress site§Discover WordPress and lay the foundations of your website|Get to grips with your WordPress site administration|Choose, install and configure the WordPress components suited to your project|Customize the content and design of your WordPress site|Finalize and launch your WordPress site",
"Bring generative AI into your daily life§Adopt the right stance toward AI§Adopt the right stance toward AI",
"Improve the impact of your presentations§Apply visual design best practices|Practice presentation design§Apply visual design best practices|Practice presentation design",
"Discover the fundamentals of UX design§Understand what is at stake in UX design|Design for users|Follow a UX design process§Understand what is at stake in UX design|Design for users|Follow the UX design process",
"Create a web mockup with Figma§Structure a wireframe on paper|Build a wireframe with Figma|Create a first mockup with Figma§Structure a wireframe on paper|Build a wireframe with Figma|Create a first mockup with Figma",
"Increase your traffic with organic search (SEO)§Integrate SEO into your organization’s marketing strategy|Choose the right keywords|Optimize your website|Climb the results faster with backlinks|Measure the impact of your SEO actions§Integrate SEO into your organization’s marketing strategy|Choose the right keywords|Optimize your website|Climb the results faster with backlinks|Measure the impact of your SEO actions",
"Go further with WordPress§Install a child theme|Enrich a WordPress theme with HTML, CSS and PHP|Debug a WordPress site§Install a child theme|Enrich a WordPress theme with HTML, CSS and PHP|Debug a WordPress site",
"AI goal: get started with artificial intelligence§Explain what artificial intelligence is|Identify the challenges and opportunities of artificial intelligence|Describe an artificial intelligence project and its sub-disciplines scientifically§Discover what artificial intelligence is|Identify the opportunities and challenges of artificial intelligence|Step into the heart of an artificial intelligence project|To conclude",
"Master the fundamentals of Excel§Get to grips with your Excel file|Lay out an Excel file|Manipulate data in Excel§Get to grips with your Excel file|Work on your Excel file|Manipulate data in Excel",
"Learn to program with JavaScript§Manipulate data with JavaScript|Write a JavaScript file|Make JavaScript interact with a web page|Create a data entry form§Manipulate data with JavaScript|Write your first JavaScript file|Make JavaScript interact with a web page|Create a data entry form",
"Learn the basics of the Python language§Create data with Python|Handle program logic in Python|Extract data from the web with Python and some of its packages§Create data with Python|Handle program logic in Python|Extract data from the web with Python packages",
"Design your TCP/IP network§Create the physical architecture of your computer network|Configure your network to ensure communication|Optimize your computer network by adding services§Create the physical architecture of your network|Configure your network to ensure communication|Optimize your network by adding services",
"Take your Excel skills further§Create a data table in Excel|Build a dashboard in Excel|Process the data of a dashboard§Create a data table in Excel|Build your dashboard|Process your dashboard data",
"Learn to program in Java§Master the basics of Java|Get to grips with object-oriented programming|Deepen your command of Java§Master the basics of Java|Get to grips with object-oriented programming|Deepen your command of Java",
"Learn to program in C§Create a C program that compiles|Create simple algorithms in C|Use pointers§Take your first steps with the C language|Organize your code with conditions, loops and functions|Use pointers and manipulate arrays|Go further to program like a pro|Bonus: structure your data",
"Get started with digital marketing§Explain the value of digital marketing and its fields of action|Design an operational marketing plan|Measure the effectiveness of marketing actions with performance indicators§Discover the value of digital marketing and its fields of action|Create a marketing plan to reach your goals|Measure the effectiveness of your marketing actions with performance indicators",
"Create and apply a brand style guide§Understand the usefulness of a style guide|Apply a style guide to different media|Maintain a style guide§Master what is at stake in a style guide|Create a style guide|Use a style guide over time",
"Get started with Linux§Describe how a Linux operating system works|Run commands in the console§Take your first steps on Linux|Use Linux as a workstation|Use Linux in your professional activity",
],
es: [
"Crea tu sitio web con HTML5 y CSS3§Dominar los fundamentos de HTML5|Dar formato a páginas web con CSS3|Organizar el contenido de las páginas web|Utilizar funciones avanzadas de HTML y CSS§Domina los fundamentos de HTML5|Da formato a tus páginas web con CSS3|Organiza el contenido de tus páginas|Utiliza funciones avanzadas de HTML y CSS",
"Prueba funcionalmente tu aplicación PHP Symfony§Implementar pruebas funcionales con los componentes que ofrece Symfony§Implementa pruebas funcionales",
"Consulta una base de datos con SQL§Iniciarse en el modelado relacional|Construir consultas SQL sencillas|Aplicar otras funciones a tus consultas SQL§Iníciate en el modelado relacional|Construye consultas SQL sencillas|Aplica otras funciones a tus consultas SQL",
"Ejercita tu pensamiento crítico§Tomar conciencia de los sesgos cognitivos|Cuestionar situaciones con pensamiento crítico|Sortear las trampas de la argumentación§Toma conciencia de los sesgos cognitivos|Cuestiona las situaciones gracias a tu pensamiento crítico|Esquiva las trampas de la argumentación",
"Crea tu primer sitio con WordPress 6§Descubrir WordPress y desplegar tu sitio rápidamente|Familiarizarse con la administración de tu sitio WordPress|Elegir, instalar y configurar los componentes WordPress adecuados a tu proyecto|Personalizar los contenidos y el diseño de tu sitio WordPress|Finalizar y lanzar tu sitio WordPress§Descubre WordPress y sienta las bases de tu sitio web|Familiarízate con la administración de tu sitio WordPress|Elige, instala y configura los componentes WordPress adecuados a tu proyecto|Personaliza los contenidos y el diseño de tu sitio WordPress|Finaliza y lanza tu sitio WordPress",
"Integra la IA generativa en tu día a día§Adoptar la actitud adecuada ante la IA§Adopta la actitud adecuada ante la IA",
"Mejora el impacto de tus presentaciones§Aplicar las buenas prácticas del diseño visual|Practicar el diseño de presentaciones§Aplica las buenas prácticas del diseño visual|Practica el diseño de presentaciones",
"Descubre los fundamentos del diseño UX§Comprender los retos del diseño UX|Diseñar para los usuarios|Seguir un proceso de diseño UX§Comprende los retos del diseño UX|Diseña para los usuarios|Sigue el proceso de diseño UX",
"Crea una maqueta web con Figma§Estructurar un wireframe en papel|Construir un wireframe con Figma|Crear una primera maqueta con Figma§Estructura un wireframe en papel|Construye un wireframe con Figma|Crea una primera maqueta con Figma",
"Aumenta tu tráfico con el posicionamiento orgánico (SEO)§Integrar el SEO en la estrategia de marketing de la organización|Elegir las palabras o expresiones clave adecuadas|Optimizar tu sitio web|Subir en los resultados gracias a los backlinks|Medir el impacto de tus acciones SEO§Integra el SEO en la estrategia de marketing de tu organización|Elige las palabras o expresiones clave adecuadas|Optimiza tu sitio web|Acelera tu ascenso en los resultados gracias a los backlinks|Mide el impacto de tus acciones SEO",
"Ve más allá con WordPress§Instalar un tema hijo|Enriquecer un tema de WordPress con HTML, CSS y PHP|Depurar un sitio WordPress§Instala un tema hijo|Enriquece un tema de WordPress con HTML, CSS y PHP|Depura un sitio WordPress",
"Objetivo IA: iníciate en la inteligencia artificial§Explicar qué es la inteligencia artificial|Identificar los retos y las oportunidades de la inteligencia artificial|Describir científicamente un proyecto de inteligencia artificial y sus subdisciplinas§Descubre qué es la inteligencia artificial|Identifica las oportunidades y los retos de la inteligencia artificial|Entra en el corazón de un proyecto de inteligencia artificial|Para concluir",
"Domina los fundamentos de Excel§Familiarizarse con tu archivo de Excel|Dar formato a un archivo de Excel|Manipular datos en Excel§Familiarízate con tu archivo de Excel|Trabaja en tu archivo de Excel|Manipula datos en Excel",
"Aprende a programar con JavaScript§Manipular datos con JavaScript|Escribir un archivo JavaScript|Hacer que JavaScript interactúe con una página web|Crear un formulario de entrada de datos§Manipula datos con JavaScript|Escribe tu primer archivo JavaScript|Haz que JavaScript interactúe con una página web|Crea un formulario de entrada de datos",
"Aprende los fundamentos del lenguaje Python§Crear datos con Python|Gestionar la lógica de programación en Python|Extraer datos de la web con Python y algunos de sus paquetes§Crea datos con Python|Gestiona la lógica del programa en Python|Extrae datos de la web con los paquetes de Python",
"Diseña tu red TCP/IP§Crear la arquitectura física de tu red informática|Configurar tu red para asegurar la comunicación|Optimizar tu red informática añadiendo servicios§Crea la arquitectura física de tu red|Configura tu red para asegurar la comunicación|Optimiza tu red añadiendo servicios",
"Perfecciónate en Excel§Crear una tabla de datos en Excel|Realizar un panel de control en Excel|Procesar los datos de un panel de control§Crea una tabla de datos en Excel|Realiza tu panel de control|Procesa los datos de tu panel de control",
"Aprende a programar en Java§Dominar los fundamentos de Java|Familiarizarse con la programación orientada a objetos|Profundizar en el dominio de Java§Domina los fundamentos de Java|Familiarízate con la programación orientada a objetos|Profundiza en tu dominio de Java",
"Aprende a programar en C§Crear un programa en C que compile|Crear algoritmos sencillos en C|Utilizar punteros§Da tus primeros pasos con el lenguaje C|Organiza tu código con condiciones, bucles y funciones|Utiliza punteros y manipula arrays|Ve más allá para programar como un profesional|Extra: estructura tus datos",
"Iníciate en el marketing digital§Explicar el interés del marketing digital y sus campos de acción|Diseñar un plan de marketing operativo|Medir la eficacia de las acciones de marketing con indicadores de rendimiento§Descubre el interés del marketing digital y sus campos de acción|Crea un plan de marketing para alcanzar tus objetivos|Mide la eficacia de tus acciones de marketing con indicadores de rendimiento",
"Crea y aplica una guía de estilo gráfico§Comprender la utilidad de una guía de estilo gráfico|Aplicar una guía de estilo gráfico a distintos soportes|Mantener una guía de estilo gráfico§Domina los retos de una guía de estilo gráfico|Crea una guía de estilo gráfico|Utiliza una guía de estilo gráfico a lo largo del tiempo",
"Iníciate en Linux§Describir el funcionamiento de un sistema operativo Linux|Ejecutar comandos en la consola§Da tus primeros pasos en Linux|Aprovecha Linux como puesto de trabajo|Utiliza Linux en tu actividad profesional",
],
de: [
"Erstelle deine Website mit HTML5 und CSS3§Die Grundlagen von HTML5 beherrschen|Webseiten mit CSS3 gestalten|Den Inhalt von Webseiten anordnen|Erweiterte HTML- und CSS-Funktionen nutzen§Beherrsche die Grundlagen von HTML5|Gestalte deine Webseiten mit CSS3|Ordne den Inhalt deiner Seiten an|Nutze erweiterte HTML- und CSS-Funktionen",
"Teste deine PHP-Symfony-Anwendung funktional§Funktionale Tests mit den Komponenten von Symfony umsetzen§Funktionale Tests umsetzen",
"Abfragen einer Datenbank mit SQL§Einstieg in die relationale Modellierung|Einfache SQL-Abfragen erstellen|Weitere Funktionen in SQL-Abfragen anwenden§Starte mit der relationalen Modellierung|Erstelle einfache SQL-Abfragen|Wende weitere Funktionen in deinen SQL-Abfragen an",
"Trainiere dein kritisches Denken§Kognitive Verzerrungen erkennen|Situationen kritisch hinterfragen|Argumentationsfallen entschärfen§Werde dir kognitiver Verzerrungen bewusst|Hinterfrage Situationen mit kritischem Denken|Durchschaue die Fallen der Argumentation",
"Erstelle deine erste Website mit WordPress 6§WordPress kennenlernen und die Website schnell bereitstellen|Die Verwaltung deiner WordPress-Website beherrschen|Die zu deinem Projekt passenden WordPress-Komponenten auswählen, installieren und konfigurieren|Inhalte und Design deiner WordPress-Website anpassen|Deine WordPress-Website fertigstellen und starten§Lerne WordPress kennen und lege die Grundlagen deiner Website|Beherrsche die Verwaltung deiner WordPress-Website|Wähle, installiere und konfiguriere die passenden WordPress-Komponenten für dein Projekt|Passe Inhalte und Design deiner WordPress-Website an|Stelle deine WordPress-Website fertig und starte sie",
"Integriere generative KI in deinen Alltag§Die richtige Haltung gegenüber KI einnehmen§Nimm die richtige Haltung gegenüber KI ein",
"Steigere die Wirkung deiner Präsentationen§Bewährte Methoden des visuellen Designs anwenden|Präsentationsdesign üben§Wende bewährte Methoden des visuellen Designs an|Übe Präsentationsdesign",
"Die Grundlagen des UX-Designs§Die Bedeutung von UX-Design verstehen|Für Nutzer gestalten|Einem UX-Designprozess folgen§Verstehe die Bedeutung von UX-Design|Gestalte für die Nutzer|Folge dem UX-Designprozess",
"Erstelle ein Web-Mockup mit Figma§Einen Wireframe auf Papier strukturieren|Einen Wireframe mit Figma erstellen|Ein erstes Mockup mit Figma erstellen§Strukturiere einen Wireframe auf Papier|Erstelle einen Wireframe mit Figma|Erstelle ein erstes Mockup mit Figma",
"Steigere deinen Traffic durch Suchmaschinenoptimierung (SEO)§SEO in die Marketingstrategie der Organisation einbinden|Die richtigen Keywords wählen|Deine Website optimieren|Den Aufstieg in den Ergebnissen durch Backlinks beschleunigen|Die Wirkung deiner SEO-Maßnahmen messen§Binde SEO in die Marketingstrategie deiner Organisation ein|Wähle die richtigen Keywords|Optimiere deine Website|Beschleunige den Aufstieg in den Ergebnissen durch Backlinks|Miss die Wirkung deiner SEO-Maßnahmen",
"Gehe mit WordPress weiter§Ein Child-Theme installieren|Ein WordPress-Theme mit HTML, CSS und PHP erweitern|Eine WordPress-Website debuggen§Installiere ein Child-Theme|Erweitere ein WordPress-Theme mit HTML, CSS und PHP|Debugge eine WordPress-Website",
"Ziel KI: Einstieg in die künstliche Intelligenz§Erklären, was künstliche Intelligenz ist|Die Herausforderungen und Chancen der künstlichen Intelligenz erkennen|Ein KI-Projekt und seine Teildisziplinen wissenschaftlich beschreiben§Entdecke, was künstliche Intelligenz ist|Erkenne die Chancen und Herausforderungen der künstlichen Intelligenz|Tauche in ein KI-Projekt ein|Zum Abschluss",
"Beherrsche die Grundlagen von Excel§Deine Excel-Datei in den Griff bekommen|Eine Excel-Datei gestalten|Daten in Excel bearbeiten§Bekomme deine Excel-Datei in den Griff|Arbeite an deiner Excel-Datei|Bearbeite Daten in Excel",
"Lerne Programmieren mit JavaScript§Daten mit JavaScript verarbeiten|Eine JavaScript-Datei schreiben|JavaScript mit einer Webseite interagieren lassen|Ein Dateneingabeformular erstellen§Verarbeite Daten mit JavaScript|Schreibe deine erste JavaScript-Datei|Lass JavaScript mit einer Webseite interagieren|Erstelle ein Dateneingabeformular",
"Lerne die Grundlagen der Sprache Python§Daten mit Python erzeugen|Die Programmlogik in Python steuern|Daten aus dem Web mit Python und einigen Paketen extrahieren§Erzeuge Daten mit Python|Steuere die Programmlogik in Python|Extrahiere Daten aus dem Web mit Python-Paketen",
"Entwirf dein TCP/IP-Netzwerk§Die physische Architektur deines Netzwerks aufbauen|Dein Netzwerk für die Kommunikation konfigurieren|Dein Netzwerk durch Dienste optimieren§Baue die physische Architektur deines Netzwerks auf|Konfiguriere dein Netzwerk für die Kommunikation|Optimiere dein Netzwerk durch zusätzliche Dienste",
"Werde besser in Excel§Eine Datentabelle in Excel erstellen|Ein Dashboard in Excel erstellen|Die Daten eines Dashboards verarbeiten§Erstelle eine Datentabelle in Excel|Erstelle dein Dashboard|Verarbeite die Daten deines Dashboards",
"Lerne Programmieren in Java§Die Grundlagen von Java beherrschen|Die objektorientierte Programmierung kennenlernen|Die Java-Kenntnisse vertiefen§Beherrsche die Grundlagen von Java|Lerne die objektorientierte Programmierung kennen|Vertiefe deine Java-Kenntnisse",
"Lerne Programmieren in C§Ein kompilierbares C-Programm erstellen|Einfache Algorithmen in C erstellen|Zeiger verwenden§Mache deine ersten Schritte mit der Sprache C|Organisiere deinen Code mit Bedingungen, Schleifen und Funktionen|Verwende Zeiger und bearbeite Arrays|Gehe weiter, um wie ein Profi zu programmieren|Bonus: Strukturiere deine Daten",
"Einstieg ins digitale Marketing§Den Nutzen des digitalen Marketings und seine Handlungsfelder erklären|Einen operativen Marketingplan entwerfen|Die Wirksamkeit von Marketingmaßnahmen mit Kennzahlen messen§Entdecke den Nutzen des digitalen Marketings und seine Handlungsfelder|Erstelle einen Marketingplan, um deine Ziele zu erreichen|Miss die Wirksamkeit deiner Marketingmaßnahmen mit Leistungskennzahlen",
"Erstelle und wende einen Styleguide an§Den Nutzen eines Styleguides verstehen|Einen Styleguide auf verschiedene Medien anwenden|Einen Styleguide pflegen§Beherrsche die Anforderungen eines Styleguides|Erstelle einen Styleguide|Nutze einen Styleguide langfristig",
"Einstieg in Linux§Die Funktionsweise eines Linux-Betriebssystems beschreiben|Befehle in der Konsole ausführen§Mache deine ersten Schritte mit Linux|Nutze Linux als Arbeitsplatz|Nutze Linux in deiner beruflichen Tätigkeit",
],
pt: [
"Crie o seu site com HTML5 e CSS3§Dominar os fundamentos do HTML5|Formatar páginas web com CSS3|Organizar o conteúdo das páginas web|Usar recursos avançados de HTML e CSS§Domine os fundamentos do HTML5|Formate as suas páginas web com CSS3|Organize o conteúdo das suas páginas|Use recursos avançados de HTML e CSS",
"Teste funcionalmente a sua aplicação PHP Symfony§Implementar testes funcionais com os componentes oferecidos pelo Symfony§Implemente testes funcionais",
"Consulte um banco de dados com SQL§Iniciar-se na modelagem relacional|Construir consultas SQL simples|Aplicar outros recursos às suas consultas SQL§Inicie-se na modelagem relacional|Construa consultas SQL simples|Aplique outros recursos às suas consultas SQL",
"Exercite o seu pensamento crítico§Tomar consciência dos vieses cognitivos|Questionar situações com pensamento crítico|Desarmar as armadilhas da argumentação§Tome consciência dos vieses cognitivos|Questione as situações com o seu pensamento crítico|Desarme as armadilhas da argumentação",
"Crie o seu primeiro site com WordPress 6§Descobrir o WordPress e implantar o seu site rapidamente|Dominar a administração do seu site WordPress|Escolher, instalar e configurar os componentes WordPress adequados ao seu projeto|Personalizar o conteúdo e o design do seu site WordPress|Finalizar e lançar o seu site WordPress§Descubra o WordPress e lance as bases do seu site|Domine a administração do seu site WordPress|Escolha, instale e configure os componentes WordPress adequados ao seu projeto|Personalize o conteúdo e o design do seu site WordPress|Finalize e lance o seu site WordPress",
"Integre a IA generativa no seu dia a dia§Adotar a postura certa diante da IA§Adote a postura certa diante da IA",
"Melhore o impacto das suas apresentações§Aplicar as boas práticas do design visual|Treinar o design de apresentações§Aplique as boas práticas do design visual|Treine o design de apresentações",
"Descubra os fundamentos do design UX§Compreender os desafios do design UX|Projetar para os usuários|Seguir um processo de design UX§Compreenda os desafios do design UX|Projete para os usuários|Siga o processo de design UX",
"Crie um protótipo web com o Figma§Estruturar um wireframe no papel|Construir um wireframe com o Figma|Criar um primeiro protótipo com o Figma§Estruture um wireframe no papel|Construa um wireframe com o Figma|Crie um primeiro protótipo com o Figma",
"Aumente o seu tráfego com a otimização orgânica (SEO)§Integrar o SEO na estratégia de marketing da organização|Escolher as palavras ou expressões-chave certas|Otimizar o seu site|Acelerar a subida nos resultados com backlinks|Medir o impacto das suas ações de SEO§Integre o SEO na estratégia de marketing da sua organização|Escolha as palavras ou expressões-chave certas|Otimize o seu site|Acelere a subida nos resultados com backlinks|Meça o impacto das suas ações de SEO",
"Vá mais longe com o WordPress§Instalar um tema filho|Enriquecer um tema WordPress com HTML, CSS e PHP|Depurar um site WordPress§Instale um tema filho|Enriqueça um tema WordPress com HTML, CSS e PHP|Depure um site WordPress",
"Objetivo IA: inicie-se na inteligência artificial§Explicar o que é a inteligência artificial|Identificar os desafios e as oportunidades da inteligência artificial|Descrever cientificamente um projeto de inteligência artificial e as suas subdisciplinas§Descubra o que é a inteligência artificial|Identifique as oportunidades e os desafios da inteligência artificial|Entre no coração de um projeto de inteligência artificial|Para concluir",
"Domine os fundamentos do Excel§Dominar o seu arquivo Excel|Formatar um arquivo Excel|Manipular dados no Excel§Domine o seu arquivo Excel|Trabalhe no seu arquivo Excel|Manipule dados no Excel",
"Aprenda a programar com JavaScript§Manipular dados com JavaScript|Escrever um arquivo JavaScript|Fazer o JavaScript interagir com uma página web|Criar um formulário de entrada de dados§Manipule dados com JavaScript|Escreva o seu primeiro arquivo JavaScript|Faça o JavaScript interagir com uma página web|Crie um formulário de entrada de dados",
"Aprenda os fundamentos da linguagem Python§Criar dados com Python|Gerenciar a lógica de programação em Python|Extrair dados da web com Python e alguns de seus pacotes§Crie dados com Python|Gerencie a lógica do programa em Python|Extraia dados da web com pacotes Python",
"Projete a sua rede TCP/IP§Criar a arquitetura física da sua rede de computadores|Configurar a sua rede para garantir a comunicação|Otimizar a sua rede de computadores adicionando serviços§Crie a arquitetura física da sua rede|Configure a sua rede para garantir a comunicação|Otimize a sua rede adicionando serviços",
"Aperfeiçoe-se no Excel§Criar uma tabela de dados no Excel|Realizar um painel de controle no Excel|Tratar os dados de um painel de controle§Crie uma tabela de dados no Excel|Realize o seu painel de controle|Trate os dados do seu painel de controle",
"Aprenda a programar em Java§Dominar os fundamentos do Java|Dominar a programação orientada a objetos|Aprofundar o domínio do Java§Domine os fundamentos do Java|Domine a programação orientada a objetos|Aprofunde o seu domínio do Java",
"Aprenda a programar em C§Criar um programa em C que compile|Criar algoritmos simples em C|Usar ponteiros§Dê os primeiros passos com a linguagem C|Organize o seu código com condições, laços e funções|Use ponteiros e manipule arrays|Vá mais longe para programar como um profissional|Bônus: estruture os seus dados",
"Inicie-se no marketing digital§Explicar o interesse do marketing digital e os seus campos de ação|Elaborar um plano de marketing operacional|Medir a eficácia das ações de marketing com indicadores de desempenho§Descubra o interesse do marketing digital e os seus campos de ação|Crie um plano de marketing para atingir os seus objetivos|Meça a eficácia das suas ações de marketing com indicadores de desempenho",
"Crie e aplique um guia de identidade visual§Compreender a utilidade de um guia de identidade visual|Aplicar um guia de identidade visual a diferentes suportes|Manter um guia de identidade visual§Domine os desafios de um guia de identidade visual|Crie um guia de identidade visual|Use um guia de identidade visual ao longo do tempo",
"Inicie-se no Linux§Descrever o funcionamento de um sistema operacional Linux|Executar comandos no console§Dê os primeiros passos no Linux|Use o Linux como estação de trabalho|Use o Linux na sua atividade profissional",
],
it: [
"Crea il tuo sito web con HTML5 e CSS3§Padroneggiare le basi di HTML5|Formattare le pagine web con CSS3|Organizzare il contenuto delle pagine web|Usare funzionalità avanzate di HTML e CSS§Padroneggia le basi di HTML5|Formatta le tue pagine web con CSS3|Organizza il contenuto delle tue pagine|Usa funzionalità avanzate di HTML e CSS",
"Testa funzionalmente la tua applicazione PHP Symfony§Implementare test funzionali con i componenti offerti da Symfony§Implementa test funzionali",
"Interroga un database con SQL§Introdursi alla modellazione relazionale|Costruire semplici query SQL|Applicare altre funzionalità alle query SQL§Introduciti alla modellazione relazionale|Costruisci semplici query SQL|Applica altre funzionalità alle tue query SQL",
"Esercita il tuo spirito critico§Prendere coscienza dei bias cognitivi|Mettere in discussione le situazioni con spirito critico|Smontare le trappole dell’argomentazione§Prendi coscienza dei bias cognitivi|Metti in discussione le situazioni con il tuo spirito critico|Smonta le trappole dell’argomentazione",
"Crea il tuo primo sito con WordPress 6§Scoprire WordPress e pubblicare rapidamente il sito|Prendere in mano l’amministrazione del sito WordPress|Scegliere, installare e configurare i componenti WordPress adatti al progetto|Personalizzare i contenuti e il design del sito WordPress|Rifinire e lanciare il sito WordPress§Scopri WordPress e getta le basi del tuo sito web|Prendi in mano l’amministrazione del tuo sito WordPress|Scegli, installa e configura i componenti WordPress adatti al tuo progetto|Personalizza i contenuti e il design del tuo sito WordPress|Rifinisci e lancia il tuo sito WordPress",
"Integra l’IA generativa nella tua quotidianità§Adottare l’atteggiamento giusto verso l’IA§Adotta l’atteggiamento giusto verso l’IA",
"Migliora l’impatto delle tue presentazioni§Applicare le buone pratiche del design visivo|Allenarsi al design delle presentazioni§Applica le buone pratiche del design visivo|Allenati al design delle presentazioni",
"Scopri i fondamenti dell’UX design§Comprendere le sfide dell’UX design|Progettare per gli utenti|Seguire un processo di UX design§Comprendi le sfide dell’UX design|Progetta per gli utenti|Segui il processo di UX design",
"Crea un mockup web con Figma§Strutturare un wireframe su carta|Costruire un wireframe con Figma|Creare un primo mockup con Figma§Struttura un wireframe su carta|Costruisci un wireframe con Figma|Crea un primo mockup con Figma",
"Aumenta il traffico con il posizionamento organico (SEO)§Integrare la SEO nella strategia di marketing dell’organizzazione|Scegliere le parole o espressioni chiave giuste|Ottimizzare il tuo sito web|Accelerare la risalita nei risultati con i backlink|Misurare l’impatto delle azioni SEO§Integra la SEO nella strategia di marketing della tua organizzazione|Scegli le parole o espressioni chiave giuste|Ottimizza il tuo sito web|Accelera la risalita nei risultati con i backlink|Misura l’impatto delle tue azioni SEO",
"Vai più a fondo con WordPress§Installare un tema child|Arricchire un tema WordPress con HTML, CSS e PHP|Fare il debug di un sito WordPress§Installa un tema child|Arricchisci un tema WordPress con HTML, CSS e PHP|Fai il debug di un sito WordPress",
"Obiettivo IA: introduzione all’intelligenza artificiale§Spiegare che cos’è l’intelligenza artificiale|Individuare le sfide e le opportunità dell’intelligenza artificiale|Descrivere scientificamente un progetto di intelligenza artificiale e le sue sottodiscipline§Scopri che cos’è l’intelligenza artificiale|Individua le opportunità e le sfide dell’intelligenza artificiale|Entra nel vivo di un progetto di intelligenza artificiale|Per concludere",
"Padroneggia i fondamenti di Excel§Prendere in mano il file Excel|Impaginare un file Excel|Manipolare i dati in Excel§Prendi in mano il tuo file Excel|Lavora sul tuo file Excel|Manipola i dati in Excel",
"Impara a programmare con JavaScript§Manipolare dati con JavaScript|Scrivere un file JavaScript|Far interagire JavaScript con una pagina web|Creare un modulo di inserimento dati§Manipola dati con JavaScript|Scrivi il tuo primo file JavaScript|Fai interagire JavaScript con una pagina web|Crea un modulo di inserimento dati",
"Impara le basi del linguaggio Python§Creare dati con Python|Gestire la logica di programmazione in Python|Estrarre dati dal web con Python e alcuni suoi pacchetti§Crea dati con Python|Gestisci la logica del programma in Python|Estrai dati dal web con i pacchetti Python",
"Progetta la tua rete TCP/IP§Creare l’architettura fisica della rete informatica|Configurare la rete per garantire la comunicazione|Ottimizzare la rete informatica aggiungendo servizi§Crea l’architettura fisica della tua rete|Configura la rete per garantire la comunicazione|Ottimizza la rete aggiungendo servizi",
"Perfezionati con Excel§Creare una tabella di dati in Excel|Realizzare una dashboard in Excel|Elaborare i dati di una dashboard§Crea una tabella di dati in Excel|Realizza la tua dashboard|Elabora i dati della tua dashboard",
"Impara a programmare in Java§Padroneggiare le basi di Java|Prendere in mano la programmazione orientata agli oggetti|Approfondire la padronanza di Java§Padroneggia le basi di Java|Prendi in mano la programmazione orientata agli oggetti|Approfondisci la tua padronanza di Java",
"Impara a programmare in C§Creare un programma in C che compila|Creare semplici algoritmi in C|Usare i puntatori§Muovi i primi passi con il linguaggio C|Organizza il codice con condizioni, cicli e funzioni|Usa i puntatori e manipola gli array|Vai oltre per programmare da professionista|Bonus: struttura i tuoi dati",
"Introduzione al marketing digitale§Spiegare l’interesse del marketing digitale e i suoi campi d’azione|Elaborare un piano di marketing operativo|Misurare l’efficacia delle azioni di marketing con gli indicatori di prestazione§Scopri l’interesse del marketing digitale e i suoi campi d’azione|Crea un piano di marketing per raggiungere i tuoi obiettivi|Misura l’efficacia delle tue azioni di marketing con gli indicatori di prestazione",
"Crea e applica un manuale di identità visiva§Comprendere l’utilità di un manuale di identità visiva|Applicare un manuale di identità visiva a diversi supporti|Mantenere un manuale di identità visiva§Padroneggia le sfide di un manuale di identità visiva|Crea un manuale di identità visiva|Usa un manuale di identità visiva nel tempo",
"Introduzione a Linux§Descrivere il funzionamento di un sistema operativo Linux|Eseguire comandi nella console§Muovi i primi passi su Linux|Usa Linux come postazione di lavoro|Usa Linux nella tua attività professionale",
],
nl: [
"Maak je website met HTML5 en CSS3§De basis van HTML5 beheersen|Webpagina’s opmaken met CSS3|De inhoud van webpagina’s indelen|Geavanceerde HTML- en CSS-functies gebruiken§Beheers de basis van HTML5|Maak je webpagina’s op met CSS3|Deel de inhoud van je pagina’s in|Gebruik geavanceerde HTML- en CSS-functies",
"Test je PHP Symfony-applicatie functioneel§Functionele tests uitvoeren met de componenten van Symfony§Voer functionele tests uit",
"Bevraag een database met SQL§Kennismaken met relationele modellering|Eenvoudige SQL-query’s bouwen|Andere functies toepassen op je SQL-query’s§Maak kennis met relationele modellering|Bouw eenvoudige SQL-query’s|Pas andere functies toe op je SQL-query’s",
"Oefen je kritisch denken§Je bewust worden van cognitieve vooroordelen|Situaties kritisch bevragen|De valkuilen van argumentatie omzeilen§Word je bewust van cognitieve vooroordelen|Bevraag situaties met kritisch denken|Omzeil de valkuilen van argumentatie",
"Maak je eerste site met WordPress 6§WordPress ontdekken en je site snel uitrollen|De beheeromgeving van je WordPress-site leren kennen|De WordPress-componenten kiezen, installeren en configureren die bij je project passen|De inhoud en het ontwerp van je WordPress-site aanpassen|Je WordPress-site afwerken en lanceren§Ontdek WordPress en leg de basis van je website|Leer de beheeromgeving van je WordPress-site kennen|Kies, installeer en configureer de WordPress-componenten die bij je project passen|Pas de inhoud en het ontwerp van je WordPress-site aan|Werk je WordPress-site af en lanceer hem",
"Integreer generatieve AI in je dagelijks leven§De juiste houding tegenover AI aannemen§Neem de juiste houding aan tegenover AI",
"Vergroot de impact van je presentaties§De goede praktijken van visueel ontwerp toepassen|Oefenen met presentatieontwerp§Pas de goede praktijken van visueel ontwerp toe|Oefen met presentatieontwerp",
"Ontdek de basis van UX-design§De uitdagingen van UX-design begrijpen|Ontwerpen voor gebruikers|Een UX-designproces volgen§Begrijp de uitdagingen van UX-design|Ontwerp voor gebruikers|Volg het UX-designproces",
"Maak een webmockup met Figma§Een wireframe op papier structureren|Een wireframe bouwen met Figma|Een eerste mockup maken met Figma§Structureer een wireframe op papier|Bouw een wireframe met Figma|Maak een eerste mockup met Figma",
"Vergroot je verkeer met organische vindbaarheid (SEO)§SEO opnemen in de marketingstrategie van de organisatie|De juiste zoekwoorden kiezen|Je website optimaliseren|Sneller stijgen in de resultaten dankzij backlinks|De impact van je SEO-acties meten§Neem SEO op in de marketingstrategie van je organisatie|Kies de juiste zoekwoorden|Optimaliseer je website|Stijg sneller in de resultaten dankzij backlinks|Meet de impact van je SEO-acties",
"Ga verder met WordPress§Een child-thema installeren|Een WordPress-thema uitbreiden met HTML, CSS en PHP|Een WordPress-site debuggen§Installeer een child-thema|Breid een WordPress-thema uit met HTML, CSS en PHP|Debug een WordPress-site",
"Doel AI: maak kennis met kunstmatige intelligentie§Uitleggen wat kunstmatige intelligentie is|De uitdagingen en kansen van kunstmatige intelligentie benoemen|Een AI-project en de deeldisciplines wetenschappelijk beschrijven§Ontdek wat kunstmatige intelligentie is|Benoem de kansen en uitdagingen van kunstmatige intelligentie|Duik in het hart van een AI-project|Tot besluit",
"Beheers de basis van Excel§Je Excel-bestand leren kennen|Een Excel-bestand opmaken|Gegevens bewerken in Excel§Leer je Excel-bestand kennen|Werk aan je Excel-bestand|Bewerk gegevens in Excel",
"Leer programmeren met JavaScript§Gegevens bewerken met JavaScript|Een JavaScript-bestand schrijven|JavaScript laten samenwerken met een webpagina|Een invoerformulier maken§Bewerk gegevens met JavaScript|Schrijf je eerste JavaScript-bestand|Laat JavaScript samenwerken met een webpagina|Maak een invoerformulier",
"Leer de basis van de programmeertaal Python§Gegevens maken met Python|De programmalogica in Python beheren|Gegevens van het web halen met Python en enkele pakketten§Maak gegevens met Python|Beheer de programmalogica in Python|Haal gegevens van het web met Python-pakketten",
"Ontwerp je TCP/IP-netwerk§De fysieke architectuur van je netwerk opzetten|Je netwerk configureren voor communicatie|Je netwerk optimaliseren met extra diensten§Zet de fysieke architectuur van je netwerk op|Configureer je netwerk voor communicatie|Optimaliseer je netwerk met extra diensten",
"Word beter in Excel§Een gegevenstabel maken in Excel|Een dashboard maken in Excel|De gegevens van een dashboard verwerken§Maak een gegevenstabel in Excel|Maak je dashboard|Verwerk de gegevens van je dashboard",
"Leer programmeren in Java§De basis van Java beheersen|Objectgeoriënteerd programmeren leren|Je kennis van Java verdiepen§Beheers de basis van Java|Leer objectgeoriënteerd programmeren|Verdiep je kennis van Java",
"Leer programmeren in C§Een C-programma maken dat compileert|Eenvoudige algoritmen maken in C|Pointers gebruiken§Zet je eerste stappen met de taal C|Organiseer je code met voorwaarden, lussen en functies|Gebruik pointers en bewerk arrays|Ga verder om te programmeren als een prof|Bonus: structureer je gegevens",
"Maak kennis met digitale marketing§Het nut van digitale marketing en de werkvelden uitleggen|Een operationeel marketingplan opstellen|De effectiviteit van marketingacties meten met prestatie-indicatoren§Ontdek het nut van digitale marketing en de werkvelden|Maak een marketingplan om je doelen te bereiken|Meet de effectiviteit van je marketingacties met prestatie-indicatoren",
"Maak en pas een huisstijlgids toe§Het nut van een huisstijlgids begrijpen|Een huisstijlgids toepassen op verschillende dragers|Een huisstijlgids onderhouden§Beheers de uitdagingen van een huisstijlgids|Maak een huisstijlgids|Gebruik een huisstijlgids op lange termijn",
"Maak kennis met Linux§De werking van een Linux-besturingssysteem beschrijven|Opdrachten uitvoeren in de console§Zet je eerste stappen op Linux|Gebruik Linux als werkstation|Gebruik Linux in je beroepsactiviteit",
],
zh: [
"用 HTML5 和 CSS3 创建你的网站§掌握 HTML5 基础|用 CSS3 美化网页|布局网页内容|使用 HTML 和 CSS 的高级功能§掌握 HTML5 基础|用 CSS3 美化你的网页|布局页面内容|使用 HTML 和 CSS 的高级功能",
"对你的 PHP Symfony 应用进行功能测试§使用 Symfony 提供的组件实现功能测试§实现功能测试",
"用 SQL 查询数据库§初步了解关系建模|构建简单的 SQL 查询|为 SQL 查询应用更多功能§初步了解关系建模|构建简单的 SQL 查询|为你的 SQL 查询应用更多功能",
"锻炼你的批判性思维§认识认知偏差|以批判性思维审视各种情境|识破论证中的陷阱§认识认知偏差|借助批判性思维审视情境|识破论证中的陷阱",
"用 WordPress 6 创建你的第一个网站§了解 WordPress 并快速部署网站|上手 WordPress 网站后台管理|选择、安装并配置适合项目的 WordPress 组件|定制 WordPress 网站的内容与设计|完成并上线你的 WordPress 网站§了解 WordPress，打好网站基础|上手 WordPress 网站后台管理|选择、安装并配置适合项目的 WordPress 组件|定制 WordPress 网站的内容与设计|完成并上线你的 WordPress 网站",
"把生成式 AI 融入日常生活§对 AI 保持正确的态度§对 AI 保持正确的态度",
"提升演示文稿的感染力§运用视觉设计的最佳实践|练习演示文稿设计§运用视觉设计的最佳实践|练习演示文稿设计",
"探索 UX 设计的基础知识§理解 UX 设计的意义|为用户而设计|遵循 UX 设计流程§理解 UX 设计的意义|为用户而设计|遵循 UX 设计流程",
"用 Figma 制作网页设计稿§在纸上构建线框图|用 Figma 构建线框图|用 Figma 制作第一份设计稿§在纸上构建线框图|用 Figma 构建线框图|用 Figma 制作第一份设计稿",
"通过自然搜索优化（SEO）提升流量§将 SEO 融入组织的营销策略|选择合适的关键词|优化你的网站|借助外链加快搜索排名提升|衡量 SEO 行动的成效§将 SEO 融入组织的营销策略|选择合适的关键词|优化你的网站|借助外链加快搜索排名提升|衡量 SEO 行动的成效",
"深入学习 WordPress§安装子主题|用 HTML、CSS 和 PHP 扩展 WordPress 主题|调试 WordPress 网站§安装子主题|用 HTML、CSS 和 PHP 扩展 WordPress 主题|调试 WordPress 网站",
"AI 入门：初识人工智能§解释什么是人工智能|识别人工智能的挑战与机遇|从科学角度描述人工智能项目及其子领域§了解什么是人工智能|识别人工智能的机遇与挑战|深入了解人工智能项目|总结",
"掌握 Excel 基础§熟悉你的 Excel 文件|排版 Excel 文件|在 Excel 中处理数据§熟悉你的 Excel 文件|处理你的 Excel 文件|在 Excel 中处理数据",
"学习用 JavaScript 编程§用 JavaScript 处理数据|编写 JavaScript 文件|让 JavaScript 与网页交互|创建数据输入表单§用 JavaScript 处理数据|编写你的第一个 JavaScript 文件|让 JavaScript 与网页交互|创建数据输入表单",
"学习 Python 语言基础§用 Python 创建数据|在 Python 中处理程序逻辑|用 Python 及其部分软件包提取网页数据§用 Python 创建数据|在 Python 中处理程序逻辑|用 Python 软件包提取网页数据",
"设计你的 TCP/IP 网络§搭建计算机网络的物理架构|配置网络以保证通信|增加服务以优化网络§搭建网络的物理架构|配置网络以保证通信|增加服务以优化网络",
"精通 Excel§在 Excel 中创建数据表|在 Excel 中制作仪表盘|处理仪表盘的数据§在 Excel 中创建数据表|制作你的仪表盘|处理仪表盘的数据",
"学习用 Java 编程§掌握 Java 基础|上手面向对象编程|深入掌握 Java§掌握 Java 基础|上手面向对象编程|深入掌握 Java",
"学习用 C 语言编程§创建可编译的 C 程序|用 C 编写简单算法|使用指针§迈出 C 语言的第一步|用条件、循环和函数组织代码|使用指针并操作数组|更进一步，像专业人士一样编程|附加内容：组织你的数据",
"初识数字营销§阐述数字营销的价值及其行动领域|设计可执行的营销计划|用绩效指标衡量营销行动的成效§了解数字营销的价值及其行动领域|制定营销计划以实现目标|用绩效指标衡量营销行动的成效",
"创建并应用视觉识别规范§理解视觉识别规范的作用|将视觉识别规范应用于不同载体|维护视觉识别规范§掌握视觉识别规范的要点|创建视觉识别规范|长期使用视觉识别规范",
"初识 Linux§描述 Linux 操作系统的运作方式|在控制台中执行命令§迈出 Linux 的第一步|把 Linux 用作工作站|在职业活动中使用 Linux",
],
ja: [
"HTML5とCSS3でウェブサイトを作ろう§HTML5の基本を習得する|CSS3でウェブページを装飾する|ウェブページの内容をレイアウトする|HTMLとCSSの高度な機能を使う§HTML5の基本を習得しよう|CSS3でウェブページを装飾しよう|ページの内容をレイアウトしよう|HTMLとCSSの高度な機能を使おう",
"PHP Symfonyアプリケーションの機能テスト§Symfonyのコンポーネントで機能テストを実装する§機能テストを実装しよう",
"SQLでデータベースに問い合わせる§リレーショナルモデリングを学ぶ|シンプルなSQLクエリを作る|SQLクエリに他の機能を適用する§リレーショナルモデリングを学ぼう|シンプルなSQLクエリを作ろう|SQLクエリに他の機能を適用しよう",
"批判的思考を鍛えよう§認知バイアスに気づく|批判的思考で状況を問い直す|議論の落とし穴を見抜く§認知バイアスに気づこう|批判的思考で状況を問い直そう|議論の落とし穴を見抜こう",
"WordPress 6で最初のサイトを作ろう§WordPressを知り、サイトを素早く公開する|WordPressサイトの管理画面を使いこなす|プロジェクトに合ったWordPressの部品を選び、インストールして設定する|WordPressサイトのコンテンツとデザインをカスタマイズする|WordPressサイトを仕上げて公開する§WordPressを知り、サイトの土台を作ろう|WordPressサイトの管理画面を使いこなそう|プロジェクトに合ったWordPressの部品を選び、導入しよう|WordPressサイトのコンテンツとデザインをカスタマイズしよう|WordPressサイトを仕上げて公開しよう",
"生成AIを日常に取り入れよう§AIに対する正しい姿勢を身につける§AIに対する正しい姿勢を身につけよう",
"プレゼンテーションのインパクトを高めよう§ビジュアルデザインの良い実践を活用する|プレゼンテーションデザインを練習する§ビジュアルデザインの良い実践を活用しよう|プレゼンテーションデザインを練習しよう",
"UXデザインの基本を知ろう§UXデザインの意義を理解する|ユーザーのために設計する|UXデザインのプロセスに沿って進める§UXデザインの意義を理解しよう|ユーザーのために設計しよう|UXデザインのプロセスに沿って進めよう",
"Figmaでウェブのモックアップを作ろう§紙でワイヤーフレームを構成する|Figmaでワイヤーフレームを作る|Figmaで最初のモックアップを作る§紙でワイヤーフレームを構成しよう|Figmaでワイヤーフレームを作ろう|Figmaで最初のモックアップを作ろう",
"自然検索（SEO）でアクセスを増やそう§SEOを組織のマーケティング戦略に組み込む|適切なキーワードを選ぶ|ウェブサイトを最適化する|被リンクで検索順位の上昇を加速する|SEO施策の効果を測定する§SEOを組織のマーケティング戦略に組み込もう|適切なキーワードを選ぼう|ウェブサイトを最適化しよう|被リンクで検索順位の上昇を加速しよう|SEO施策の効果を測定しよう",
"WordPressをさらに深く§子テーマをインストールする|HTML、CSS、PHPでWordPressテーマを拡張する|WordPressサイトをデバッグする§子テーマをインストールしよう|HTML、CSS、PHPでWordPressテーマを拡張しよう|WordPressサイトをデバッグしよう",
"AI入門：人工知能を知ろう§人工知能とは何かを説明する|人工知能の課題と機会を見極める|人工知能プロジェクトとその下位分野を科学的に説明する§人工知能とは何かを知ろう|人工知能の機会と課題を見極めよう|人工知能プロジェクトの核心に迫ろう|まとめ",
"Excelの基本をマスターしよう§Excelファイルを使いこなす|Excelファイルをレイアウトする|Excelでデータを扱う§Excelファイルを使いこなそう|Excelファイルで作業しよう|Excelでデータを扱おう",
"JavaScriptでプログラミングを学ぼう§JavaScriptでデータを扱う|JavaScriptファイルを書く|JavaScriptとウェブページを連携させる|データ入力フォームを作る§JavaScriptでデータを扱おう|最初のJavaScriptファイルを書こう|JavaScriptとウェブページを連携させよう|データ入力フォームを作ろう",
"Python言語の基本を学ぼう§Pythonでデータを作る|Pythonでプログラムのロジックを扱う|Pythonとパッケージでウェブからデータを抽出する§Pythonでデータを作ろう|Pythonでプログラムのロジックを扱おう|Pythonのパッケージでウェブからデータを抽出しよう",
"TCP/IPネットワークを設計しよう§コンピュータネットワークの物理構成を作る|通信できるようにネットワークを設定する|サービスを追加してネットワークを最適化する§ネットワークの物理構成を作ろう|通信できるようにネットワークを設定しよう|サービスを追加してネットワークを最適化しよう",
"Excelを極めよう§Excelでデータ表を作る|Excelでダッシュボードを作る|ダッシュボードのデータを処理する§Excelでデータ表を作ろう|ダッシュボードを作ろう|ダッシュボードのデータを処理しよう",
"Javaでプログラミングを学ぼう§Javaの基本を習得する|オブジェクト指向プログラミングを学ぶ|Javaの習熟を深める§Javaの基本を習得しよう|オブジェクト指向プログラミングを学ぼう|Javaの習熟を深めよう",
"C言語でプログラミングを学ぼう§コンパイルできるCプログラムを作る|Cで簡単なアルゴリズムを作る|ポインタを使う§C言語の第一歩を踏み出そう|条件・ループ・関数でコードを整理しよう|ポインタを使い、配列を操作しよう|さらに進んでプロのようにプログラミングしよう|おまけ：データを構造化しよう",
"デジタルマーケティング入門§デジタルマーケティングの意義と活動領域を説明する|実行可能なマーケティングプランを設計する|成果指標でマーケティング施策の効果を測定する§デジタルマーケティングの意義と活動領域を知ろう|目標を達成するマーケティングプランを作ろう|成果指標でマーケティング施策の効果を測定しよう",
"ブランドガイドラインを作成・活用しよう§ブランドガイドラインの有用性を理解する|ブランドガイドラインをさまざまな媒体に適用する|ブランドガイドラインを維持する§ブランドガイドラインの要点を押さえよう|ブランドガイドラインを作ろう|ブランドガイドラインを長期的に活用しよう",
"Linux入門§Linuxオペレーティングシステムの仕組みを説明する|コンソールでコマンドを実行する§Linuxの第一歩を踏み出そう|Linuxを仕事用の端末として使おう|仕事の現場でLinuxを活用しよう",
],
ru: [
"Создайте свой сайт на HTML5 и CSS3§Освоить основы HTML5|Оформлять веб-страницы с помощью CSS3|Размещать содержимое веб-страниц|Использовать расширенные возможности HTML и CSS§Освойте основы HTML5|Оформите веб-страницы с помощью CSS3|Разместите содержимое страниц|Используйте расширенные возможности HTML и CSS",
"Функциональное тестирование приложения PHP Symfony§Реализовать функциональные тесты с помощью компонентов Symfony§Реализуйте функциональные тесты",
"Запросы к базе данных на SQL§Познакомиться с реляционным моделированием|Составлять простые SQL-запросы|Применять другие возможности в SQL-запросах§Познакомьтесь с реляционным моделированием|Составьте простые SQL-запросы|Применяйте другие возможности в SQL-запросах",
"Развивайте критическое мышление§Осознавать когнитивные искажения|Критически оценивать ситуации|Распознавать ловушки аргументации§Осознайте когнитивные искажения|Критически оценивайте ситуации|Распознавайте ловушки аргументации",
"Создайте свой первый сайт на WordPress 6§Познакомиться с WordPress и быстро развернуть сайт|Освоить администрирование сайта на WordPress|Выбрать, установить и настроить компоненты WordPress под проект|Настроить содержимое и дизайн сайта на WordPress|Завершить работу и запустить сайт на WordPress§Познакомьтесь с WordPress и заложите основу сайта|Освойте администрирование сайта на WordPress|Выберите, установите и настройте компоненты WordPress под проект|Настройте содержимое и дизайн сайта на WordPress|Завершите работу и запустите сайт на WordPress",
"Внедрите генеративный ИИ в повседневную жизнь§Выработать правильную позицию по отношению к ИИ§Выработайте правильную позицию по отношению к ИИ",
"Повысьте впечатление от ваших презентаций§Применять лучшие практики визуального дизайна|Тренироваться в дизайне презентаций§Применяйте лучшие практики визуального дизайна|Тренируйтесь в дизайне презентаций",
"Основы UX-дизайна§Понять задачи UX-дизайна|Проектировать для пользователей|Следовать процессу UX-дизайна§Поймите задачи UX-дизайна|Проектируйте для пользователей|Следуйте процессу UX-дизайна",
"Создайте макет сайта в Figma§Набросать вайрфрейм на бумаге|Построить вайрфрейм в Figma|Создать первый макет в Figma§Набросайте вайрфрейм на бумаге|Постройте вайрфрейм в Figma|Создайте первый макет в Figma",
"Увеличьте трафик с помощью органического продвижения (SEO)§Встроить SEO в маркетинговую стратегию организации|Подобрать правильные ключевые слова и выражения|Оптимизировать сайт|Ускорить рост в выдаче с помощью обратных ссылок|Измерить эффект SEO-действий§Встройте SEO в маркетинговую стратегию организации|Подберите правильные ключевые слова и выражения|Оптимизируйте сайт|Ускорьте рост в выдаче с помощью обратных ссылок|Измерьте эффект SEO-действий",
"Идите дальше с WordPress§Установить дочернюю тему|Расширить тему WordPress с помощью HTML, CSS и PHP|Отладить сайт на WordPress§Установите дочернюю тему|Расширьте тему WordPress с помощью HTML, CSS и PHP|Отладьте сайт на WordPress",
"Цель — ИИ: знакомство с искусственным интеллектом§Объяснить, что такое искусственный интеллект|Определить вызовы и возможности искусственного интеллекта|Научно описать проект искусственного интеллекта и его поддисциплины§Узнайте, что такое искусственный интеллект|Определите возможности и вызовы искусственного интеллекта|Погрузитесь в проект искусственного интеллекта|В заключение",
"Освойте основы Excel§Освоиться в файле Excel|Оформлять файл Excel|Работать с данными в Excel§Освойтесь в файле Excel|Работайте с файлом Excel|Работайте с данными в Excel",
"Научитесь программировать на JavaScript§Работать с данными в JavaScript|Написать файл JavaScript|Связать JavaScript с веб-страницей|Создать форму ввода данных§Работайте с данными в JavaScript|Напишите первый файл JavaScript|Свяжите JavaScript с веб-страницей|Создайте форму ввода данных",
"Освойте основы языка Python§Создавать данные в Python|Управлять логикой программы в Python|Извлекать данные из интернета с помощью Python и его пакетов§Создавайте данные в Python|Управляйте логикой программы в Python|Извлекайте данные из интернета с помощью пакетов Python",
"Спроектируйте свою сеть TCP/IP§Создать физическую архитектуру компьютерной сети|Настроить сеть для обеспечения связи|Оптимизировать сеть, добавив службы§Создайте физическую архитектуру сети|Настройте сеть для обеспечения связи|Оптимизируйте сеть, добавив службы",
"Совершенствуйтесь в Excel§Создать таблицу данных в Excel|Создать панель мониторинга в Excel|Обработать данные панели мониторинга§Создайте таблицу данных в Excel|Создайте панель мониторинга|Обработайте данные панели мониторинга",
"Научитесь программировать на Java§Освоить основы Java|Освоить объектно-ориентированное программирование|Углубить владение Java§Освойте основы Java|Освойте объектно-ориентированное программирование|Углубите владение Java",
"Научитесь программировать на C§Создать программу на C, которая компилируется|Создавать простые алгоритмы на C|Использовать указатели§Сделайте первые шаги в языке C|Организуйте код с помощью условий, циклов и функций|Используйте указатели и работайте с массивами|Идите дальше, чтобы программировать как профессионал|Бонус: структурируйте данные",
"Знакомство с цифровым маркетингом§Объяснить пользу цифрового маркетинга и его области действия|Составить операционный маркетинговый план|Измерять эффективность маркетинговых действий с помощью показателей§Узнайте о пользе цифрового маркетинга и его областях действия|Создайте маркетинговый план для достижения целей|Измеряйте эффективность маркетинговых действий с помощью показателей",
"Создайте и применяйте руководство по фирменному стилю§Понять пользу руководства по фирменному стилю|Применять руководство по фирменному стилю на разных носителях|Поддерживать руководство по фирменному стилю§Освойте задачи руководства по фирменному стилю|Создайте руководство по фирменному стилю|Используйте руководство по фирменному стилю на протяжении времени",
"Знакомство с Linux§Описать принцип работы операционной системы Linux|Выполнять команды в консоли§Сделайте первые шаги в Linux|Используйте Linux как рабочую станцию|Используйте Linux в профессиональной деятельности",
],
hi: [
"HTML5 और CSS3 से अपनी वेबसाइट बनाएँ§HTML5 की बुनियादी बातों में महारत हासिल करना|CSS3 से वेब पेजों को सजाना|वेब पेजों की सामग्री को व्यवस्थित करना|HTML और CSS की उन्नत सुविधाओं का उपयोग करना§HTML5 की बुनियादी बातों में महारत हासिल करें|CSS3 से अपने वेब पेज सजाएँ|अपने पेजों की सामग्री व्यवस्थित करें|HTML और CSS की उन्नत सुविधाओं का उपयोग करें",
"अपने PHP Symfony एप्लिकेशन का फ़ंक्शनल परीक्षण करें§Symfony के घटकों से फ़ंक्शनल टेस्ट लागू करना§फ़ंक्शनल टेस्ट लागू करें",
"SQL से डेटाबेस में क्वेरी करें§रिलेशनल मॉडलिंग से परिचय पाना|सरल SQL क्वेरी बनाना|SQL क्वेरी में अन्य सुविधाएँ लागू करना§रिलेशनल मॉडलिंग से परिचय पाएँ|सरल SQL क्वेरी बनाएँ|अपनी SQL क्वेरी में अन्य सुविधाएँ लागू करें",
"अपनी आलोचनात्मक सोच को निखारें§संज्ञानात्मक पूर्वाग्रहों को पहचानना|आलोचनात्मक सोच से स्थितियों पर सवाल उठाना|तर्क के जालों को भाँपना§संज्ञानात्मक पूर्वाग्रहों को पहचानें|आलोचनात्मक सोच से स्थितियों पर सवाल उठाएँ|तर्क के जालों को भाँपें",
"WordPress 6 से अपनी पहली साइट बनाएँ§WordPress को जानना और साइट को जल्दी तैनात करना|अपनी WordPress साइट का एडमिन संभालना|प्रोजेक्ट के अनुरूप WordPress घटक चुनना, इंस्टॉल करना और कॉन्फ़िगर करना|अपनी WordPress साइट की सामग्री और डिज़ाइन को अनुकूलित करना|अपनी WordPress साइट को पूरा करना और लॉन्च करना§WordPress को जानें और अपनी साइट की नींव रखें|अपनी WordPress साइट का एडमिन संभालें|प्रोजेक्ट के अनुरूप WordPress घटक चुनें, इंस्टॉल करें और कॉन्फ़िगर करें|अपनी WordPress साइट की सामग्री और डिज़ाइन को अनुकूलित करें|अपनी WordPress साइट को पूरा करें और लॉन्च करें",
"जनरेटिव AI को अपने रोज़मर्रा में शामिल करें§AI के प्रति सही रवैया अपनाना§AI के प्रति सही रवैया अपनाएँ",
"अपनी प्रस्तुतियों का प्रभाव बढ़ाएँ§विज़ुअल डिज़ाइन की अच्छी पद्धतियाँ अपनाना|प्रस्तुति डिज़ाइन का अभ्यास करना§विज़ुअल डिज़ाइन की अच्छी पद्धतियाँ अपनाएँ|प्रस्तुति डिज़ाइन का अभ्यास करें",
"UX डिज़ाइन की बुनियादी बातें जानें§UX डिज़ाइन के महत्व को समझना|उपयोगकर्ताओं के लिए डिज़ाइन करना|UX डिज़ाइन प्रक्रिया का पालन करना§UX डिज़ाइन के महत्व को समझें|उपयोगकर्ताओं के लिए डिज़ाइन करें|UX डिज़ाइन प्रक्रिया का पालन करें",
"Figma से वेब मॉकअप बनाएँ§कागज़ पर वायरफ़्रेम तैयार करना|Figma में वायरफ़्रेम बनाना|Figma में पहला मॉकअप बनाना§कागज़ पर वायरफ़्रेम तैयार करें|Figma में वायरफ़्रेम बनाएँ|Figma में पहला मॉकअप बनाएँ",
"प्राकृतिक खोज अनुकूलन (SEO) से अपना ट्रैफ़िक बढ़ाएँ§SEO को संगठन की मार्केटिंग रणनीति में शामिल करना|सही कीवर्ड या अभिव्यक्तियाँ चुनना|अपनी वेबसाइट को अनुकूलित करना|बैकलिंक से परिणामों में ऊपर चढ़ना तेज़ करना|अपने SEO प्रयासों का प्रभाव मापना§SEO को अपने संगठन की मार्केटिंग रणनीति में शामिल करें|सही कीवर्ड या अभिव्यक्तियाँ चुनें|अपनी वेबसाइट को अनुकूलित करें|बैकलिंक से परिणामों में ऊपर चढ़ना तेज़ करें|अपने SEO प्रयासों का प्रभाव मापें",
"WordPress में और आगे बढ़ें§चाइल्ड थीम इंस्टॉल करना|HTML, CSS और PHP से WordPress थीम को समृद्ध करना|WordPress साइट को डीबग करना§चाइल्ड थीम इंस्टॉल करें|HTML, CSS और PHP से WordPress थीम को समृद्ध करें|WordPress साइट को डीबग करें",
"लक्ष्य AI: कृत्रिम बुद्धिमत्ता से परिचय§कृत्रिम बुद्धिमत्ता क्या है, यह समझाना|कृत्रिम बुद्धिमत्ता की चुनौतियों और अवसरों को पहचानना|कृत्रिम बुद्धिमत्ता परियोजना और उसकी उप-शाखाओं का वैज्ञानिक वर्णन करना§जानें कि कृत्रिम बुद्धिमत्ता क्या है|कृत्रिम बुद्धिमत्ता के अवसरों और चुनौतियों को पहचानें|कृत्रिम बुद्धिमत्ता परियोजना के केंद्र में उतरें|समापन",
"Excel की बुनियादी बातों में महारत हासिल करें§अपनी Excel फ़ाइल को संभालना|Excel फ़ाइल का लेआउट बनाना|Excel में डेटा को संभालना§अपनी Excel फ़ाइल को संभालें|अपनी Excel फ़ाइल पर काम करें|Excel में डेटा को संभालें",
"JavaScript से प्रोग्रामिंग सीखें§JavaScript से डेटा को संभालना|JavaScript फ़ाइल लिखना|JavaScript को वेब पेज से जोड़ना|डेटा इनपुट फ़ॉर्म बनाना§JavaScript से डेटा को संभालें|अपनी पहली JavaScript फ़ाइल लिखें|JavaScript को वेब पेज से जोड़ें|डेटा इनपुट फ़ॉर्म बनाएँ",
"Python भाषा की बुनियादी बातें सीखें§Python से डेटा बनाना|Python में प्रोग्राम का तर्क संभालना|Python और उसके कुछ पैकेजों से वेब का डेटा निकालना§Python से डेटा बनाएँ|Python में प्रोग्राम का तर्क संभालें|Python पैकेजों से वेब का डेटा निकालें",
"अपना TCP/IP नेटवर्क डिज़ाइन करें§अपने कंप्यूटर नेटवर्क की भौतिक संरचना बनाना|संचार सुनिश्चित करने के लिए नेटवर्क को कॉन्फ़िगर करना|सेवाएँ जोड़कर नेटवर्क को अनुकूलित करना§अपने नेटवर्क की भौतिक संरचना बनाएँ|संचार सुनिश्चित करने के लिए नेटवर्क को कॉन्फ़िगर करें|सेवाएँ जोड़कर नेटवर्क को अनुकूलित करें",
"Excel में दक्षता पाएँ§Excel में डेटा तालिका बनाना|Excel में डैशबोर्ड बनाना|डैशबोर्ड के डेटा को संसाधित करना§Excel में डेटा तालिका बनाएँ|अपना डैशबोर्ड बनाएँ|अपने डैशबोर्ड के डेटा को संसाधित करें",
"Java में प्रोग्रामिंग सीखें§Java की बुनियादी बातों में महारत हासिल करना|ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग को समझना|Java की पकड़ को गहरा करना§Java की बुनियादी बातों में महारत हासिल करें|ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग को समझें|Java की पकड़ को गहरा करें",
"C में प्रोग्रामिंग सीखें§कंपाइल होने वाला C प्रोग्राम बनाना|C में सरल एल्गोरिद्म बनाना|पॉइंटर का उपयोग करना§C भाषा के साथ पहला कदम बढ़ाएँ|शर्तों, लूप और फ़ंक्शन से अपने कोड को व्यवस्थित करें|पॉइंटर का उपयोग करें और ऐरे को संभालें|प्रोफ़ेशनल की तरह प्रोग्राम करने के लिए आगे बढ़ें|बोनस: अपने डेटा को संरचित करें",
"डिजिटल मार्केटिंग से परिचय§डिजिटल मार्केटिंग के लाभ और कार्यक्षेत्र समझाना|व्यावहारिक मार्केटिंग योजना बनाना|प्रदर्शन संकेतकों से मार्केटिंग कार्रवाइयों की प्रभावशीलता मापना§डिजिटल मार्केटिंग के लाभ और कार्यक्षेत्र जानें|लक्ष्य पाने के लिए मार्केटिंग योजना बनाएँ|प्रदर्शन संकेतकों से अपनी मार्केटिंग कार्रवाइयों की प्रभावशीलता मापें",
"ग्राफ़िक चार्टर बनाएँ और लागू करें§ग्राफ़िक चार्टर की उपयोगिता समझना|ग्राफ़िक चार्टर को अलग-अलग माध्यमों पर लागू करना|ग्राफ़िक चार्टर को बनाए रखना§ग्राफ़िक चार्टर के मुख्य पहलुओं में महारत हासिल करें|ग्राफ़िक चार्टर बनाएँ|ग्राफ़िक चार्टर को समय के साथ उपयोग करें",
"Linux से परिचय§Linux ऑपरेटिंग सिस्टम की कार्यप्रणाली बताना|कंसोल में कमांड चलाना§Linux पर पहला कदम बढ़ाएँ|Linux को वर्कस्टेशन के रूप में इस्तेमाल करें|अपने पेशेवर काम में Linux का उपयोग करें",
],
ko: [
"HTML5와 CSS3로 웹사이트 만들기§HTML5 기초 익히기|CSS3로 웹 페이지 꾸미기|웹 페이지 콘텐츠 배치하기|HTML과 CSS의 고급 기능 사용하기§HTML5 기초를 익히세요|CSS3로 웹 페이지를 꾸미세요|페이지 콘텐츠를 배치하세요|HTML과 CSS의 고급 기능을 사용하세요",
"PHP Symfony 애플리케이션 기능 테스트§Symfony가 제공하는 컴포넌트로 기능 테스트 구현하기§기능 테스트를 구현하세요",
"SQL로 데이터베이스 조회하기§관계형 모델링 입문|간단한 SQL 쿼리 작성하기|SQL 쿼리에 다른 기능 적용하기§관계형 모델링을 시작하세요|간단한 SQL 쿼리를 작성하세요|SQL 쿼리에 다른 기능을 적용하세요",
"비판적 사고 기르기§인지 편향 인식하기|비판적 사고로 상황 따져 보기|논증의 함정 피하기§인지 편향을 인식하세요|비판적 사고로 상황을 따져 보세요|논증의 함정을 피하세요",
"WordPress 6로 첫 사이트 만들기§WordPress를 알아보고 사이트를 빠르게 배포하기|WordPress 사이트 관리 익히기|프로젝트에 맞는 WordPress 구성 요소를 선택, 설치, 설정하기|WordPress 사이트의 콘텐츠와 디자인 맞춤 설정하기|WordPress 사이트를 마무리하고 공개하기§WordPress를 알아보고 사이트의 기반을 다지세요|WordPress 사이트 관리를 익히세요|프로젝트에 맞는 WordPress 구성 요소를 선택, 설치, 설정하세요|WordPress 사이트의 콘텐츠와 디자인을 맞춤 설정하세요|WordPress 사이트를 마무리하고 공개하세요",
"생성형 AI를 일상에 접목하기§AI에 대한 올바른 자세 갖추기§AI에 대한 올바른 자세를 갖추세요",
"프레젠테이션의 임팩트 높이기§시각 디자인의 좋은 사례 활용하기|프레젠테이션 디자인 연습하기§시각 디자인의 좋은 사례를 활용하세요|프레젠테이션 디자인을 연습하세요",
"UX 디자인의 기초 알아보기§UX 디자인의 중요성 이해하기|사용자를 위해 설계하기|UX 디자인 프로세스 따르기§UX 디자인의 중요성을 이해하세요|사용자를 위해 설계하세요|UX 디자인 프로세스를 따르세요",
"Figma로 웹 목업 만들기§종이에 와이어프레임 구성하기|Figma로 와이어프레임 만들기|Figma로 첫 목업 만들기§종이에 와이어프레임을 구성하세요|Figma로 와이어프레임을 만드세요|Figma로 첫 목업을 만드세요",
"자연 검색(SEO)으로 트래픽 늘리기§SEO를 조직의 마케팅 전략에 통합하기|알맞은 키워드 고르기|웹사이트 최적화하기|백링크로 검색 순위 상승 가속하기|SEO 활동의 효과 측정하기§SEO를 조직의 마케팅 전략에 통합하세요|알맞은 키워드를 고르세요|웹사이트를 최적화하세요|백링크로 검색 순위 상승을 가속하세요|SEO 활동의 효과를 측정하세요",
"WordPress 더 깊이 알아보기§자식 테마 설치하기|HTML, CSS, PHP로 WordPress 테마 확장하기|WordPress 사이트 디버깅하기§자식 테마를 설치하세요|HTML, CSS, PHP로 WordPress 테마를 확장하세요|WordPress 사이트를 디버깅하세요",
"AI 목표: 인공지능 입문§인공지능이 무엇인지 설명하기|인공지능의 과제와 기회 파악하기|인공지능 프로젝트와 하위 분야를 과학적으로 설명하기§인공지능이 무엇인지 알아보세요|인공지능의 기회와 과제를 파악하세요|인공지능 프로젝트의 핵심으로 들어가세요|마무리",
"Excel 기초 익히기§Excel 파일 익히기|Excel 파일 레이아웃 잡기|Excel에서 데이터 다루기§Excel 파일을 익히세요|Excel 파일로 작업하세요|Excel에서 데이터를 다루세요",
"JavaScript로 프로그래밍 배우기§JavaScript로 데이터 다루기|JavaScript 파일 작성하기|JavaScript와 웹 페이지 연동하기|데이터 입력 양식 만들기§JavaScript로 데이터를 다루세요|첫 JavaScript 파일을 작성하세요|JavaScript와 웹 페이지를 연동하세요|데이터 입력 양식을 만드세요",
"Python 언어 기초 배우기§Python으로 데이터 만들기|Python에서 프로그램 로직 다루기|Python과 일부 패키지로 웹 데이터 추출하기§Python으로 데이터를 만드세요|Python에서 프로그램 로직을 다루세요|Python 패키지로 웹 데이터를 추출하세요",
"나만의 TCP/IP 네트워크 설계하기§컴퓨터 네트워크의 물리적 구조 만들기|통신이 되도록 네트워크 설정하기|서비스를 추가해 네트워크 최적화하기§네트워크의 물리적 구조를 만드세요|통신이 되도록 네트워크를 설정하세요|서비스를 추가해 네트워크를 최적화하세요",
"Excel 실력 끌어올리기§Excel에서 데이터 표 만들기|Excel에서 대시보드 만들기|대시보드 데이터 처리하기§Excel에서 데이터 표를 만드세요|대시보드를 만드세요|대시보드의 데이터를 처리하세요",
"Java로 프로그래밍 배우기§Java 기초 익히기|객체 지향 프로그래밍 익히기|Java 숙련도 높이기§Java 기초를 익히세요|객체 지향 프로그래밍을 익히세요|Java 숙련도를 높이세요",
"C로 프로그래밍 배우기§컴파일되는 C 프로그램 만들기|C로 간단한 알고리즘 만들기|포인터 사용하기§C 언어 첫걸음을 떼세요|조건문, 반복문, 함수로 코드를 정리하세요|포인터를 사용하고 배열을 다루세요|전문가처럼 프로그래밍하기 위해 더 나아가세요|보너스: 데이터를 구조화하세요",
"디지털 마케팅 입문§디지털 마케팅의 의의와 활동 분야 설명하기|실행 가능한 마케팅 계획 세우기|성과 지표로 마케팅 활동의 효과 측정하기§디지털 마케팅의 의의와 활동 분야를 알아보세요|목표 달성을 위한 마케팅 계획을 세우세요|성과 지표로 마케팅 활동의 효과를 측정하세요",
"브랜드 가이드라인 만들고 적용하기§브랜드 가이드라인의 쓸모 이해하기|브랜드 가이드라인을 여러 매체에 적용하기|브랜드 가이드라인 유지하기§브랜드 가이드라인의 핵심을 익히세요|브랜드 가이드라인을 만드세요|브랜드 가이드라인을 장기적으로 활용하세요",
"Linux 입문§Linux 운영체제의 작동 방식 설명하기|콘솔에서 명령 실행하기§Linux 첫걸음을 떼세요|Linux를 업무용 작업 환경으로 활용하세요|업무 활동에 Linux를 활용하세요",
],
};

// Classement par compétence du référentiel BTS SIO (LEFICHIER.pdf) : "id" -> [[cours, partie], ...] ; [cours] = cours entier.
// Bloc 1 : 1.1 à 1.6 · Bloc 2 SLAM : 2.1 à 2.3 · Bloc 2 SISR : R2.1 à R2.3 · Bloc 3 (SLAM et SISR) : 3.1 à 3.5
const OC_MAP = {
  "1.3": [[0, 0], [0, 1], [0, 2], [0, 3], [4], [9], [10, 0], [10, 1], [19, 0], [19, 2], [20]],
  "1.4": [[7, 2], [19, 1]],
  "1.5": [[15, 2], [21, 1]],
  "1.6": [[3, 0], [3, 1], [3, 2], [5, 0], [6, 0], [6, 1], [11, 0], [11, 1]],
  "2.1": [[0, 2], [0, 3], [1, 0], [7, 1], [8, 0], [8, 1], [8, 2], [10, 1], [13, 0], [13, 1], [13, 2], [14, 0], [14, 1], [17, 0], [17, 1], [17, 2], [18, 0], [18, 1], [18, 2], [18, 3]],
  "2.2": [[1, 0], [10, 2]],
  "2.3": [[2, 0], [2, 1], [2, 2], [12, 2], [14, 2], [16, 0], [16, 2]],
  "3.5": [[10, 2], [13, 3], [18, 3]],
  "R2.1": [[15, 0]],
  "R2.2": [[15, 1], [15, 2], [21, 0]],
};

// Bloc 2 de l'option SISR (absent de tryhackme-v3.js) : titre du bloc puis les 3 compétences.
const OC_SISR = {
  fr: ["Bloc n° 2 — Administration des systèmes et des réseaux (SISR)", "Concevoir une solution d’infrastructure réseau", "Installer, tester et déployer une solution d’infrastructure réseau", "Exploiter, dépanner et superviser une solution d’infrastructure réseau"],
  en: ["Block 2 — Systems and network administration (SISR)", "Design a network infrastructure solution", "Install, test and deploy a network infrastructure solution", "Operate, troubleshoot and monitor a network infrastructure solution"],
  es: ["Bloque 2 — Administración de sistemas y redes (SISR)", "Diseñar una solución de infraestructura de red", "Instalar, probar y desplegar una solución de infraestructura de red", "Explotar, reparar y supervisar una solución de infraestructura de red"],
  de: ["Block 2 — Administration von Systemen und Netzwerken (SISR)", "Eine Netzwerkinfrastruktur-Lösung entwerfen", "Eine Netzwerkinfrastruktur-Lösung installieren, testen und bereitstellen", "Eine Netzwerkinfrastruktur-Lösung betreiben, Störungen beheben und überwachen"],
  pt: ["Bloco 2 — Administração de sistemas e redes (SISR)", "Projetar uma solução de infraestrutura de rede", "Instalar, testar e implantar uma solução de infraestrutura de rede", "Operar, solucionar problemas e supervisionar uma solução de infraestrutura de rede"],
  it: ["Blocco 2 — Amministrazione di sistemi e reti (SISR)", "Progettare una soluzione di infrastruttura di rete", "Installare, testare e distribuire una soluzione di infrastruttura di rete", "Gestire, risolvere i problemi e monitorare una soluzione di infrastruttura di rete"],
  nl: ["Blok 2 — Beheer van systemen en netwerken (SISR)", "Een netwerkinfrastructuuroplossing ontwerpen", "Een netwerkinfrastructuuroplossing installeren, testen en uitrollen", "Een netwerkinfrastructuuroplossing beheren, storingen verhelpen en bewaken"],
  zh: ["模块 2 — 系统与网络管理（SISR）", "设计网络基础设施解决方案", "安装、测试并部署网络基础设施解决方案", "运行、排障并监控网络基础设施解决方案"],
  ja: ["ブロック2 — システムとネットワークの管理（SISR）", "ネットワークインフラのソリューションを設計する", "ネットワークインフラのソリューションを導入・テスト・展開する", "ネットワークインフラのソリューションを運用・障害対応・監視する"],
  ru: ["Блок 2 — Администрирование систем и сетей (SISR)", "Спроектировать решение сетевой инфраструктуры", "Установить, протестировать и развернуть решение сетевой инфраструктуры", "Эксплуатировать, устранять неполадки и контролировать решение сетевой инфраструктуры"],
  hi: ["ब्लॉक 2 — सिस्टम और नेटवर्क प्रशासन (SISR)", "नेटवर्क इन्फ्रास्ट्रक्चर समाधान डिज़ाइन करना", "नेटवर्क इन्फ्रास्ट्रक्चर समाधान इंस्टॉल, परीक्षण और तैनात करना", "नेटवर्क इन्फ्रास्ट्रक्चर समाधान का संचालन, समस्या-निवारण और निगरानी करना"],
  ko: ["블록 2 — 시스템 및 네트워크 관리 (SISR)", "네트워크 인프라 솔루션 설계하기", "네트워크 인프라 솔루션 설치·테스트·배포하기", "네트워크 인프라 솔루션 운영·장애 대응·모니터링하기"],
};

// ui : titre profil, titre cours, bouton, compteur, objectifs, « Partie », ouvrir le cours, note
const OC_UI = {
  fr: ["MON PARCOURS", "COURS SUIVIS", "VOIR OPENCLASSROOMS", "{n} cours · {h} h", "Objectifs pédagogiques", "Partie", "OUVRIR LE COURS", "Titres repris du site d’OpenClassrooms."],
  en: ["MY PATH", "COMPLETED COURSES", "VIEW OPENCLASSROOMS", "{n} courses · {h} h", "Learning objectives", "Part", "OPEN COURSE", "Titles taken from the OpenClassrooms website (translated; hover for the French original)."],
  es: ["MI RECORRIDO", "CURSOS REALIZADOS", "VER OPENCLASSROOMS", "{n} cursos · {h} h", "Objetivos pedagógicos", "Parte", "ABRIR EL CURSO", "Títulos tomados del sitio de OpenClassrooms (traducidos; pasa el cursor para ver el original)."],
  de: ["MEIN WEG", "ABSOLVIERTE KURSE", "OPENCLASSROOMS ANSEHEN", "{n} Kurse · {h} Std.", "Lernziele", "Teil", "KURS ÖFFNEN", "Titel von der OpenClassrooms-Website (übersetzt; mit der Maus darüber erscheint das französische Original)."],
  pt: ["MEU PERCURSO", "CURSOS CONCLUÍDOS", "VER OPENCLASSROOMS", "{n} cursos · {h} h", "Objetivos pedagógicos", "Parte", "ABRIR O CURSO", "Títulos retirados do site da OpenClassrooms (traduzidos; passe o mouse para ver o original)."],
  it: ["IL MIO PERCORSO", "CORSI SVOLTI", "VEDI OPENCLASSROOMS", "{n} corsi · {h} h", "Obiettivi formativi", "Parte", "APRI IL CORSO", "Titoli tratti dal sito di OpenClassrooms (tradotti; passa il mouse per l’originale)."],
  nl: ["MIJN TRAJECT", "GEVOLGDE CURSUSSEN", "BEKIJK OPENCLASSROOMS", "{n} cursussen · {h} u", "Leerdoelen", "Deel", "CURSUS OPENEN", "Titels van de OpenClassrooms-website (vertaald; beweeg eroverheen voor het Franse origineel)."],
  zh: ["我的历程", "已完成的课程", "查看 OPENCLASSROOMS", "{n} 门课程 · {h} 小时", "学习目标", "第", "打开课程", "标题取自 OpenClassrooms 网站（已翻译，鼠标悬停可见法语原文）。"],
  ja: ["私の歩み", "修了したコース", "OPENCLASSROOMSを見る", "{n}コース · {h}時間", "学習目標", "パート", "コースを開く", "タイトルはOpenClassroomsのサイトから引用（翻訳済み。カーソルを合わせるとフランス語の原文）。"],
  ru: ["МОЙ ПУТЬ", "ПРОЙДЕННЫЕ КУРСЫ", "ОТКРЫТЬ OPENCLASSROOMS", "{n} курса · {h} ч", "Цели обучения", "Часть", "ОТКРЫТЬ КУРС", "Названия взяты с сайта OpenClassrooms (переведены; при наведении — оригинал на французском)."],
  hi: ["मेरा सफ़र", "पूरे किए गए कोर्स", "OPENCLASSROOMS देखें", "{n} कोर्स · {h} घंटे", "सीखने के उद्देश्य", "भाग", "कोर्स खोलें", "शीर्षक OpenClassrooms की वेबसाइट से लिए गए हैं (अनूदित; फ़्रेंच मूल देखने के लिए कर्सर रखें)।"],
  ko: ["나의 여정", "수료한 강의", "OPENCLASSROOMS 보기", "강의 {n}개 · {h}시간", "학습 목표", "파트", "강의 열기", "제목은 OpenClassrooms 사이트에서 가져왔습니다(번역본, 마우스를 올리면 프랑스어 원문)."],
};

function renderOC(){
  const root = document.getElementById('oc-root');
  if (!root) return;
  const lang = getLang();
  const U = OC_UI[lang] || OC_UI.fr;
  const T = THM_TEXT[lang] || THM_TEXT.fr;
  const LV = THM_LEVELS[lang] || THM_LEVELS.fr;
  const S = OC_SISR[lang] || OC_SISR.fr;
  const chKey = (c) => (c.ch && c.ch[lang]) ? lang : 'en'; // chapitres : langue courante, sinon anglais
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const partLabel = (n) => (lang === 'zh' ? U[5] + ' ' + n + ' 部分' : U[5] + ' ' + n);
  // "titre § objectifs § parties" -> objet
  const parse = (lg, i) => { const [t, g, p] = (OC_TXT[lg] || OC_TXT.fr)[i].split('§'); return { title: t, goals: g.split('|'), parts: p.split('|') }; };
  root.innerHTML = '';

  const section = (title, alt) => {
    const s = root.appendChild(el('section', alt ? 'alt' : ''));
    const inner = s.appendChild(el('div', 'section-inner'));
    inner.appendChild(el('h2', 'section-title', title));
    return inner;
  };
  const totalHours = OC_COURSES.reduce((n, c) => n + c.hours, 0);

  // Profil : carte de dresseur
  const profile = section(U[0]).appendChild(el('div', 'trainer-card'));
  profile.appendChild(el('div', 'portrait')).innerHTML = badgeSVG(20);
  const info = profile.appendChild(el('div'));
  info.appendChild(el('h3', '', 'OPENCLASSROOMS'));
  info.appendChild(el('div', '', U[3].replace('{n}', OC_COURSES.length).replace('{h}', totalHours)));
  const cta = info.appendChild(el('a', 'cta-button thm-cta', U[2]));
  cta.href = 'https://openclassrooms.edu/fr/courses'; cta.target = '_blank'; cta.rel = 'noopener';

  // Cours : panneaux dépliables, objectifs, parties (et chapitres quand ils sont repris)
  const courses = section(U[1] + ' (' + OC_COURSES.length + ')', true);
  courses.appendChild(el('p', '', U[7]));
  OC_COURSES.forEach((c, ci) => {
    const L = parse(lang, ci), F = parse('fr', ci);
    const card = courses.appendChild(el('details', 'route-sign thm-card'));
    if (ci === 0) card.open = true;
    const sum = card.appendChild(el('summary'));
    const h = sum.appendChild(el('h3', '', L.title));
    h.title = F.title;
    const meta = card.appendChild(el('div', 'thm-meta'));
    meta.appendChild(el('span', 'tag ' + (c.level === 1 ? 'lv-e' : 'lv-m'), LV[c.level]));
    meta.appendChild(el('span', 'tag', c.hours + ' h'));
    const open = card.appendChild(el('a', 'cta-button thm-cta', U[6]));
    open.href = c.url; open.target = '_blank'; open.rel = 'noopener';
    card.appendChild(el('h4', 'oc-part', U[4]));
    const goals = card.appendChild(el('ul'));
    L.goals.forEach((g, k) => { const li = goals.appendChild(el('li', '', g)); li.title = F.goals[k] || ''; });
    L.parts.forEach((p, pi) => {
      const ph = card.appendChild(el('h4', 'oc-part', partLabel(pi + 1) + ' — ' + p));
      ph.title = F.parts[pi];
      const chs = c.ch && c.ch[chKey(c)] && c.ch[chKey(c)][pi];
      if (!chs) return;
      const grid = card.appendChild(el('ul', 'item-list'));
      chs.forEach((chTitle, k) => {
        const li = grid.appendChild(el('li', 'item-row thm-room'));
        li.title = c.ch.fr[pi][k];
        li.appendChild(el('span', 'thm-name', chTitle));
      });
    });
  });

  // Compétences du référentiel BTS SIO (LEFICHIER.pdf) : seulement celles qui ont un cours relié, rangées par bloc
  const comps = section(T.ui[3]);
  const flat = THM_SKILLS.flat();
  const bloc3 = T.blocks[2].replace(/\s*[(（][^)）]*[)）]\s*$/, '') + ' (SLAM · SISR)';
  const BLOCKS = [
    { title: T.blocks[0], ids: THM_SKILLS[0] },
    { title: T.blocks[1], ids: THM_SKILLS[1] },
    { title: S[0], ids: ['R2.1', 'R2.2', 'R2.3'] },
    { title: bloc3, ids: THM_SKILLS[2] },
  ];
  const skillName = (id) => id[0] === 'R' ? S[Number(id.slice(-1))] : T.skills[flat.indexOf(id)];
  BLOCKS.forEach(b => {
    const used = b.ids.filter(id => OC_MAP[id]);
    if (!used.length) return;
    comps.appendChild(el('h3', 'thm-block', b.title));
    const path = comps.appendChild(el('div', 'route-path'));
    used.forEach(id => {
      const card = path.appendChild(el('div', 'route-stop')).appendChild(el('div', 'route-sign'));
      card.appendChild(el('h3', '', id.replace('R', '') + ' — ' + skillName(id)));
      const ul = card.appendChild(el('ul', 'thm-proofs'));
      OC_MAP[id].forEach(([ci, pi]) => {
        const c = OC_COURSES[ci];
        const li = ul.appendChild(el('li'));
        const a = li.appendChild(el('a', '', parse(lang, ci).title));
        a.href = c.url; a.target = '_blank'; a.rel = 'noopener';
        if (pi !== undefined) li.appendChild(document.createTextNode(' : ' + parse(lang, ci).parts[pi]));
      });
    });
  });
  decorateLinks();
}

onReady(() => {
  renderOC();
  new MutationObserver(renderOC).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
});
