// Page SecNumAcadémie. Réutilise script.js (getLang, onReady, renderIcons, decorateLinks)
// et tryhackme-v3.js (THM_TEXT, THM_SKILLS : blocs et compétences du BTS SIO, déjà traduits en 12 langues).
// Les textes propres à cette page (SNA_TXT) existent dans les 12 langues du site ; le français sert d'original (infobulles).
 
// ─── Attestation ──────────────────────────────────────────────────────────────
// Dépose ton image à côté de secnumacademie.html avec l'un de ces noms : elle remplace l'encart toute seule.
const SNA_CERT_FILES = [
  'attestation-secnumacademie.png',
  'attestation-secnumacademie.jpg',
  'attestation-secnumacademie.jpeg',
  'attestation-secnumacademie.webp',
];
 
// Page de présentation officielle de l'ANSSI
const SNA_URL = 'https://cyber.gouv.fr/le-mooc-secnumacademie';
 
// ─── Textes ───────────────────────────────────────────────────────────────────
const SNA_TXT = {
  fr: {
    ui: {
      cert: "MON ATTESTATION",
      slotHint: "Ajoute l’image de ton attestation ici",
      slotFile: "Nom de fichier attendu :",
      certAlt: "Attestation de réussite SecNumAcadémie — Lucas Debruyne",
      certOpen: "Ouvrir l’attestation en grand",
      intro: "SecNumAcadémie est le MOOC gratuit de l’ANSSI (Agence nationale de la sécurité des systèmes d’information) pour s’initier à la cybersécurité. Il se compose de 4 modules de 5 unités : vidéos, cours écrits, études de cas, bonnes pratiques et quiz. L’attestation est délivrée à partir de 80 % de réussite à toutes les unités.",
      facts: [["ORGANISME", "ANSSI"], ["FORMAT", "4 modules · 20 unités"], ["VALIDATION", "80 % minimum à chaque unité"], ["ACCÈS", "Gratuit, en ligne, à son rythme"]],
      btn: "PRÉSENTATION DE L’ANSSI",
      modules: "LES 4 MODULES",
      modulesNote: "Intitulés des modules et des unités repris du programme officiel de l’ANSSI.",
      module: "Module",
      unit: "Unité",
      unitsCount: "5 unités",
      unitsHead: "Les 5 unités",
      linked: "Compétences BTS SIO :",
      compsNote: "Compétences du référentiel du BTS SIO reliées à ce MOOC. Un clic sur un module l’ouvre dans la liste ci-dessus.",
    },
    modules: [
      { title: "Panorama de la SSI",
        desc: "Poser les bases : un monde hyperconnecté et ses risques, les acteurs de la cybersécurité, la protection du cyberespace et les règles d’or de la sécurité.",
        units: ["Un monde numérique hyperconnecté", "Un monde à hauts risques", "Les acteurs de la cybersécurité", "Protéger le cyberespace", "Les règles d’or de la sécurité"] },
      { title: "Sécurité de l’authentification",
        desc: "Comprendre comment prouver son identité en ligne, les attaques visant les mots de passe, comment les choisir et les gérer, avec une ouverture sur la cryptographie.",
        units: ["Les principes de l’authentification", "Attaques sur les mots de passe", "Sécuriser son mot de passe", "Gérer ses mots de passe", "Pour aller plus loin : notions de cryptographie"] },
      { title: "Sécurité sur Internet",
        desc: "Adopter les bons réflexes : fichiers téléchargés, navigation web, messagerie électronique, et fonctionnement d’une connexion web.",
        units: ["Internet, de quoi s’agit-il ?", "Les fichiers en provenance d’Internet", "La navigation web", "La messagerie électronique", "Pour aller plus loin : l’envers du décor d’une connexion web"] },
      { title: "Sécurité du poste de travail et nomadisme",
        desc: "Sécuriser ses équipements au bureau, à la maison et en déplacement : poste de travail, réseau domestique, objets connectés, mobilité et séparation des usages.",
        units: ["Sécurité du poste de travail", "Le réseau domestique", "Les objets connectés dans la maison", "Mobilité", "Pour aller plus loin : la séparation des usages"] },
    ],
    why: {
      "3.1": "Chiffrement, mobilité et séparation des usages : protéger les données personnelles et professionnelles.",
      "3.2": "Authentification, mots de passe robustes et gestion des accès : protéger les identifiants de l’organisation.",
      "3.3": "Sécurisation du poste de travail, du réseau, des objets connectés et des appareils mobiles ; bons usages des utilisateurs.",
      "3.4": "Menaces, acteurs et règles d’or ; réflexes face aux fichiers douteux, à la navigation et à la messagerie.",
      "3.5": "Cryptographie et fonctionnement d’une connexion web : bases utiles pour sécuriser une application web.",
    },
  },
  en: {
    ui: {
      cert: "MY CERTIFICATE",
      slotHint: "Add your certificate image here",
      slotFile: "Expected file name:",
      certAlt: "SecNumAcadémie completion certificate — Lucas Debruyne",
      certOpen: "Open the certificate full size",
      intro: "SecNumAcadémie is the free MOOC from ANSSI (the French national cybersecurity agency) for getting started with cybersecurity. It has 4 modules of 5 units each: videos, written lessons, case studies, good practices and quizzes. The certificate is issued once every unit is passed with at least 80%.",
      facts: [["ISSUER", "ANSSI"], ["FORMAT", "4 modules · 20 units"], ["PASSING MARK", "80% minimum on each unit"], ["ACCESS", "Free, online, at your own pace"]],
      btn: "ANSSI PRESENTATION",
      modules: "THE 4 MODULES",
      modulesNote: "Module and unit titles taken from the official ANSSI programme (translated; hover for the French original).",
      module: "Module",
      unit: "Unit",
      unitsCount: "5 units",
      unitsHead: "The 5 units",
      linked: "BTS SIO competencies:",
      compsNote: "BTS SIO competencies linked to this MOOC. Clicking a module opens it in the list above.",
    },
    modules: [
      { title: "ISS overview",
        desc: "Laying the groundwork: a hyperconnected world and its risks, the cybersecurity players, protecting cyberspace and the golden rules of security.",
        units: ["A hyperconnected digital world", "A high-risk world", "The cybersecurity players", "Protecting cyberspace", "The golden rules of security"] },
      { title: "Authentication security",
        desc: "Understanding how identity is proven online, attacks on passwords, how to choose and manage them, with an introduction to cryptography.",
        units: ["The principles of authentication", "Attacks on passwords", "Securing your password", "Managing your passwords", "Going further: notions of cryptography"] },
      { title: "Internet security",
        desc: "Building good habits: downloaded files, web browsing, email, and how a web connection works.",
        units: ["The Internet: what is it?", "Files coming from the Internet", "Web browsing", "Email", "Going further: behind the scenes of a web connection"] },
      { title: "Workstation security and mobile working",
        desc: "Securing your equipment at work, at home and on the move: workstation, home network, connected devices, mobility and separating uses.",
        units: ["Workstation security", "The home network", "Connected devices at home", "Mobility", "Going further: separating uses"] },
    ],
    why: {
      "3.1": "Encryption, mobility and separation of uses: protecting personal and professional data.",
      "3.2": "Authentication, strong passwords and access management: protecting the organisation’s credentials.",
      "3.3": "Securing the workstation, the network, connected devices and mobile equipment; good user practices.",
      "3.4": "Threats, players and golden rules; reflexes for suspicious files, browsing and email.",
      "3.5": "Cryptography and how a web connection works: useful foundations for securing a web application.",
    },
  },
  es: {"ui": {"cert": "MI CERTIFICADO", "slotHint": "Añade aquí la imagen de tu certificado", "slotFile": "Nombre de archivo esperado:", "certAlt": "Certificado de superación de SecNumAcadémie — Lucas Debruyne", "certOpen": "Abrir el certificado a tamaño completo", "intro": "SecNumAcadémie es el MOOC gratuito de la ANSSI (la agencia nacional francesa de ciberseguridad) para iniciarse en la ciberseguridad. Consta de 4 módulos de 5 unidades: vídeos, lecciones escritas, casos prácticos, buenas prácticas y cuestionarios. El certificado se emite al superar todas las unidades con al menos un 80 %.", "facts": [["ORGANISMO", "ANSSI"], ["FORMATO", "4 módulos · 20 unidades"], ["APROBADO", "80 % mínimo en cada unidad"], ["ACCESO", "Gratuito, en línea, a tu ritmo"]], "btn": "PRESENTACIÓN DE LA ANSSI", "modules": "LOS 4 MÓDULOS", "modulesNote": "Títulos de los módulos y unidades tomados del programa oficial de la ANSSI (traducidos; pasa el cursor para ver el original en francés).", "module": "Módulo", "unit": "Unidad", "unitsCount": "5 unidades", "unitsHead": "Las 5 unidades", "linked": "Competencias del BTS SIO:", "compsNote": "Competencias del BTS SIO relacionadas con este MOOC. Un clic en un módulo lo abre en la lista de arriba."}, "modules": [{"title": "Panorama de la seguridad de los sistemas de información", "desc": "Sentar las bases: un mundo hiperconectado y sus riesgos, los actores de la ciberseguridad, la protección del ciberespacio y las reglas de oro de la seguridad.", "units": ["Un mundo digital hiperconectado", "Un mundo de alto riesgo", "Los actores de la ciberseguridad", "Proteger el ciberespacio", "Las reglas de oro de la seguridad"]}, {"title": "Seguridad de la autenticación", "desc": "Comprender cómo se demuestra la identidad en línea, los ataques a las contraseñas, cómo elegirlas y gestionarlas, con una introducción a la criptografía.", "units": ["Los principios de la autenticación", "Ataques a las contraseñas", "Proteger tu contraseña", "Gestionar tus contraseñas", "Para ir más lejos: nociones de criptografía"]}, {"title": "Seguridad en Internet", "desc": "Adquirir buenos reflejos: archivos descargados, navegación web, correo electrónico y funcionamiento de una conexión web.", "units": ["Internet, ¿de qué se trata?", "Los archivos procedentes de Internet", "La navegación web", "El correo electrónico", "Para ir más lejos: entre bastidores de una conexión web"]}, {"title": "Seguridad del puesto de trabajo y movilidad", "desc": "Proteger los equipos en la oficina, en casa y en movimiento: puesto de trabajo, red doméstica, objetos conectados, movilidad y separación de usos.", "units": ["Seguridad del puesto de trabajo", "La red doméstica", "Los objetos conectados en casa", "Movilidad", "Para ir más lejos: la separación de usos"]}], "why": {"3.1": "Cifrado, movilidad y separación de usos: proteger los datos personales y profesionales.", "3.2": "Autenticación, contraseñas robustas y gestión de accesos: proteger las credenciales de la organización.", "3.3": "Protección del puesto de trabajo, de la red, de los objetos conectados y de los dispositivos móviles; buenos usos de los usuarios.", "3.4": "Amenazas, actores y reglas de oro; reflejos ante archivos dudosos, navegación y correo electrónico.", "3.5": "Criptografía y funcionamiento de una conexión web: bases útiles para proteger una aplicación web."}},
  de: {"ui": {"cert": "MEINE BESCHEINIGUNG", "slotHint": "Füge hier das Bild deiner Bescheinigung ein", "slotFile": "Erwarteter Dateiname:", "certAlt": "SecNumAcadémie-Teilnahmebescheinigung — Lucas Debruyne", "certOpen": "Bescheinigung in voller Größe öffnen", "intro": "SecNumAcadémie ist der kostenlose MOOC der ANSSI (der französischen nationalen Cybersicherheitsbehörde) für den Einstieg in die Cybersicherheit. Er besteht aus 4 Modulen mit je 5 Einheiten: Videos, schriftliche Lektionen, Fallstudien, bewährte Praktiken und Quizze. Die Bescheinigung wird ausgestellt, wenn alle Einheiten mit mindestens 80 % bestanden sind.", "facts": [["HERAUSGEBER", "ANSSI"], ["FORMAT", "4 Module · 20 Einheiten"], ["BESTEHENSGRENZE", "Mindestens 80 % je Einheit"], ["ZUGANG", "Kostenlos, online, im eigenen Tempo"]], "btn": "VORSTELLUNG DER ANSSI", "modules": "DIE 4 MODULE", "modulesNote": "Titel der Module und Einheiten aus dem offiziellen Programm der ANSSI (übersetzt; mit der Maus darüber erscheint das französische Original).", "module": "Modul", "unit": "Einheit", "unitsCount": "5 Einheiten", "unitsHead": "Die 5 Einheiten", "linked": "Kompetenzen des BTS SIO:", "compsNote": "Kompetenzen des BTS SIO, die mit diesem MOOC verknüpft sind. Ein Klick auf ein Modul öffnet es in der Liste oben."}, "modules": [{"title": "Überblick über die Informationssicherheit", "desc": "Grundlagen schaffen: eine vernetzte Welt und ihre Risiken, die Akteure der Cybersicherheit, der Schutz des Cyberraums und die goldenen Regeln der Sicherheit.", "units": ["Eine hypervernetzte digitale Welt", "Eine Welt mit hohen Risiken", "Die Akteure der Cybersicherheit", "Den Cyberraum schützen", "Die goldenen Regeln der Sicherheit"]}, {"title": "Sicherheit der Authentifizierung", "desc": "Verstehen, wie man online seine Identität nachweist, welche Angriffe es auf Passwörter gibt, wie man sie wählt und verwaltet, mit einem Ausblick auf die Kryptografie.", "units": ["Die Grundlagen der Authentifizierung", "Angriffe auf Passwörter", "Sein Passwort absichern", "Seine Passwörter verwalten", "Weiterführend: Grundbegriffe der Kryptografie"]}, {"title": "Sicherheit im Internet", "desc": "Gute Reflexe entwickeln: heruntergeladene Dateien, Surfen im Web, E-Mail und die Funktionsweise einer Webverbindung.", "units": ["Das Internet: worum geht es?", "Dateien aus dem Internet", "Surfen im Web", "Die E-Mail", "Weiterführend: hinter den Kulissen einer Webverbindung"]}, {"title": "Sicherheit am Arbeitsplatz und mobiles Arbeiten", "desc": "Die eigenen Geräte im Büro, zu Hause und unterwegs absichern: Arbeitsplatzrechner, Heimnetzwerk, vernetzte Geräte, Mobilität und Trennung der Nutzungen.", "units": ["Sicherheit des Arbeitsplatzrechners", "Das Heimnetzwerk", "Vernetzte Geräte im Haushalt", "Mobilität", "Weiterführend: die Trennung der Nutzungen"]}], "why": {"3.1": "Verschlüsselung, Mobilität und Trennung der Nutzungen: persönliche und berufliche Daten schützen.", "3.2": "Authentifizierung, starke Passwörter und Zugriffsverwaltung: die Zugangsdaten der Organisation schützen.", "3.3": "Absicherung von Arbeitsplatz, Netzwerk, vernetzten Geräten und mobilen Geräten; gutes Nutzerverhalten.", "3.4": "Bedrohungen, Akteure und goldene Regeln; Reflexe bei verdächtigen Dateien, beim Surfen und bei E-Mails.", "3.5": "Kryptografie und Funktionsweise einer Webverbindung: nützliche Grundlagen, um eine Webanwendung abzusichern."}},
  pt: {"ui": {"cert": "O MEU CERTIFICADO", "slotHint": "Adicione aqui a imagem do seu certificado", "slotFile": "Nome de arquivo esperado:", "certAlt": "Certificado de conclusão do SecNumAcadémie — Lucas Debruyne", "certOpen": "Abrir o certificado em tamanho real", "intro": "O SecNumAcadémie é o MOOC gratuito da ANSSI (a agência nacional francesa de cibersegurança) para iniciar-se em cibersegurança. É composto por 4 módulos de 5 unidades: vídeos, aulas escritas, estudos de caso, boas práticas e questionários. O certificado é emitido quando todas as unidades são aprovadas com pelo menos 80 %.", "facts": [["ORGANISMO", "ANSSI"], ["FORMATO", "4 módulos · 20 unidades"], ["APROVAÇÃO", "Mínimo de 80 % em cada unidade"], ["ACESSO", "Gratuito, online, no seu ritmo"]], "btn": "APRESENTAÇÃO DA ANSSI", "modules": "OS 4 MÓDULOS", "modulesNote": "Títulos dos módulos e das unidades retirados do programa oficial da ANSSI (traduzidos; passe o mouse para ver o original em francês).", "module": "Módulo", "unit": "Unidade", "unitsCount": "5 unidades", "unitsHead": "As 5 unidades", "linked": "Competências do BTS SIO:", "compsNote": "Competências do BTS SIO ligadas a este MOOC. Um clique em um módulo o abre na lista acima."}, "modules": [{"title": "Panorama da segurança dos sistemas de informação", "desc": "Estabelecer as bases: um mundo hiperconectado e seus riscos, os atores da cibersegurança, a proteção do ciberespaço e as regras de ouro da segurança.", "units": ["Um mundo digital hiperconectado", "Um mundo de alto risco", "Os atores da cibersegurança", "Proteger o ciberespaço", "As regras de ouro da segurança"]}, {"title": "Segurança da autenticação", "desc": "Entender como se prova a identidade online, os ataques às senhas, como escolhê-las e gerenciá-las, com uma abertura para a criptografia.", "units": ["Os princípios da autenticação", "Ataques às senhas", "Proteger a sua senha", "Gerenciar as suas senhas", "Para ir mais longe: noções de criptografia"]}, {"title": "Segurança na Internet", "desc": "Adquirir bons reflexos: arquivos baixados, navegação na web, e-mail e funcionamento de uma conexão web.", "units": ["Internet: do que se trata?", "Os arquivos vindos da Internet", "A navegação na web", "O correio eletrônico", "Para ir mais longe: os bastidores de uma conexão web"]}, {"title": "Segurança do posto de trabalho e mobilidade", "desc": "Proteger os equipamentos no escritório, em casa e em deslocamento: posto de trabalho, rede doméstica, objetos conectados, mobilidade e separação de usos.", "units": ["Segurança do posto de trabalho", "A rede doméstica", "Os objetos conectados em casa", "Mobilidade", "Para ir mais longe: a separação de usos"]}], "why": {"3.1": "Criptografia, mobilidade e separação de usos: proteger os dados pessoais e profissionais.", "3.2": "Autenticação, senhas robustas e gestão de acessos: proteger as credenciais da organização.", "3.3": "Proteção do posto de trabalho, da rede, dos objetos conectados e dos dispositivos móveis; bons usos pelos usuários.", "3.4": "Ameaças, atores e regras de ouro; reflexos diante de arquivos duvidosos, da navegação e do e-mail.", "3.5": "Criptografia e funcionamento de uma conexão web: bases úteis para proteger uma aplicação web."}},
  it: {"ui": {"cert": "IL MIO ATTESTATO", "slotHint": "Aggiungi qui l’immagine del tuo attestato", "slotFile": "Nome del file previsto:", "certAlt": "Attestato di superamento SecNumAcadémie — Lucas Debruyne", "certOpen": "Apri l’attestato a dimensione piena", "intro": "SecNumAcadémie è il MOOC gratuito dell’ANSSI (l’agenzia nazionale francese per la cybersicurezza) per avvicinarsi alla cybersicurezza. È composto da 4 moduli di 5 unità: video, lezioni scritte, casi di studio, buone pratiche e quiz. L’attestato viene rilasciato quando tutte le unità sono superate con almeno l’80 %.", "facts": [["ENTE", "ANSSI"], ["FORMATO", "4 moduli · 20 unità"], ["SOGLIA DI SUPERAMENTO", "Almeno 80 % in ogni unità"], ["ACCESSO", "Gratuito, online, con i propri tempi"]], "btn": "PRESENTAZIONE DELL’ANSSI", "modules": "I 4 MODULI", "modulesNote": "Titoli dei moduli e delle unità tratti dal programma ufficiale dell’ANSSI (tradotti; passa il mouse per l’originale francese).", "module": "Modulo", "unit": "Unità", "unitsCount": "5 unità", "unitsHead": "Le 5 unità", "linked": "Competenze del BTS SIO:", "compsNote": "Competenze del BTS SIO collegate a questo MOOC. Un clic su un modulo lo apre nell’elenco qui sopra."}, "modules": [{"title": "Panoramica sulla sicurezza dei sistemi informativi", "desc": "Porre le basi: un mondo iperconnesso e i suoi rischi, gli attori della cybersicurezza, la protezione del cyberspazio e le regole d’oro della sicurezza.", "units": ["Un mondo digitale iperconnesso", "Un mondo ad alto rischio", "Gli attori della cybersicurezza", "Proteggere il cyberspazio", "Le regole d’oro della sicurezza"]}, {"title": "Sicurezza dell’autenticazione", "desc": "Capire come si dimostra l’identità online, gli attacchi alle password, come sceglierle e gestirle, con un’apertura sulla crittografia.", "units": ["I principi dell’autenticazione", "Attacchi alle password", "Proteggere la propria password", "Gestire le proprie password", "Per approfondire: nozioni di crittografia"]}, {"title": "Sicurezza su Internet", "desc": "Acquisire i buoni riflessi: file scaricati, navigazione web, posta elettronica e funzionamento di una connessione web.", "units": ["Internet: di cosa si tratta?", "I file provenienti da Internet", "La navigazione web", "La posta elettronica", "Per approfondire: dietro le quinte di una connessione web"]}, {"title": "Sicurezza della postazione di lavoro e mobilità", "desc": "Proteggere le proprie apparecchiature in ufficio, a casa e in movimento: postazione di lavoro, rete domestica, oggetti connessi, mobilità e separazione degli usi.", "units": ["Sicurezza della postazione di lavoro", "La rete domestica", "Gli oggetti connessi in casa", "Mobilità", "Per approfondire: la separazione degli usi"]}], "why": {"3.1": "Cifratura, mobilità e separazione degli usi: proteggere i dati personali e professionali.", "3.2": "Autenticazione, password robuste e gestione degli accessi: proteggere le credenziali dell’organizzazione.", "3.3": "Messa in sicurezza della postazione di lavoro, della rete, degli oggetti connessi e dei dispositivi mobili; buone abitudini degli utenti.", "3.4": "Minacce, attori e regole d’oro; riflessi di fronte a file dubbi, alla navigazione e alla posta elettronica.", "3.5": "Crittografia e funzionamento di una connessione web: basi utili per mettere in sicurezza un’applicazione web."}},
  nl: {"ui": {"cert": "MIJN CERTIFICAAT", "slotHint": "Voeg hier de afbeelding van je certificaat toe", "slotFile": "Verwachte bestandsnaam:", "certAlt": "SecNumAcadémie-certificaat — Lucas Debruyne", "certOpen": "Open het certificaat op volledige grootte", "intro": "SecNumAcadémie is de gratis MOOC van de ANSSI (het Franse nationale agentschap voor cyberbeveiliging) om kennis te maken met cybersecurity. Hij bestaat uit 4 modules van 5 eenheden: video’s, geschreven lessen, casestudy’s, goede praktijken en quizzen. Het certificaat wordt uitgereikt als alle eenheden met minstens 80 % zijn behaald.", "facts": [["UITGEVER", "ANSSI"], ["OPZET", "4 modules · 20 eenheden"], ["SLAAGGRENS", "Minstens 80 % per eenheid"], ["TOEGANG", "Gratis, online, in je eigen tempo"]], "btn": "PRESENTATIE VAN DE ANSSI", "modules": "DE 4 MODULES", "modulesNote": "Titels van de modules en eenheden uit het officiële programma van de ANSSI (vertaald; beweeg eroverheen voor het Franse origineel).", "module": "Module", "unit": "Eenheid", "unitsCount": "5 eenheden", "unitsHead": "De 5 eenheden", "linked": "Competenties van de BTS SIO:", "compsNote": "Competenties van de BTS SIO die met deze MOOC verbonden zijn. Een klik op een module opent die in de lijst hierboven."}, "modules": [{"title": "Overzicht van informatiebeveiliging", "desc": "De basis leggen: een hyperverbonden wereld en haar risico’s, de spelers in cybersecurity, de bescherming van de cyberruimte en de gouden regels van beveiliging.", "units": ["Een hyperverbonden digitale wereld", "Een wereld met hoge risico’s", "De spelers in cybersecurity", "De cyberruimte beschermen", "De gouden regels van beveiliging"]}, {"title": "Beveiliging van authenticatie", "desc": "Begrijpen hoe je online je identiteit bewijst, welke aanvallen er op wachtwoorden zijn, hoe je ze kiest en beheert, met een uitstapje naar cryptografie.", "units": ["De principes van authenticatie", "Aanvallen op wachtwoorden", "Je wachtwoord beveiligen", "Je wachtwoorden beheren", "Verder gaan: basisbegrippen van cryptografie"]}, {"title": "Veiligheid op internet", "desc": "Goede reflexen aanleren: gedownloade bestanden, surfen op het web, e-mail en de werking van een webverbinding.", "units": ["Internet: waar gaat het om?", "Bestanden afkomstig van internet", "Surfen op het web", "E-mail", "Verder gaan: achter de schermen van een webverbinding"]}, {"title": "Beveiliging van de werkplek en mobiel werken", "desc": "Je apparatuur beveiligen op kantoor, thuis en onderweg: werkplek, thuisnetwerk, verbonden apparaten, mobiliteit en scheiding van gebruik.", "units": ["Beveiliging van de werkplek", "Het thuisnetwerk", "Verbonden apparaten in huis", "Mobiliteit", "Verder gaan: scheiding van gebruik"]}], "why": {"3.1": "Versleuteling, mobiliteit en scheiding van gebruik: persoonlijke en professionele gegevens beschermen.", "3.2": "Authenticatie, sterke wachtwoorden en toegangsbeheer: de inloggegevens van de organisatie beschermen.", "3.3": "Beveiliging van de werkplek, het netwerk, verbonden apparaten en mobiele apparatuur; goed gebruikersgedrag.", "3.4": "Dreigingen, spelers en gouden regels; reflexen bij verdachte bestanden, surfen en e-mail.", "3.5": "Cryptografie en de werking van een webverbinding: nuttige basis om een webapplicatie te beveiligen."}},
  zh: {"ui": {"cert": "我的证书", "slotHint": "在此添加你的证书图片", "slotFile": "预期文件名：", "certAlt": "SecNumAcadémie 结业证书 — Lucas Debruyne", "certOpen": "查看证书大图", "intro": "SecNumAcadémie 是 ANSSI（法国国家网络安全局）推出的免费慕课，帮助初学者入门网络安全。课程共 4 个模块，每个模块 5 个单元，包含视频、文字课程、案例分析、良好实践和测验。所有单元得分均不低于 80% 即可获得证书。", "facts": [["颁发机构", "ANSSI"], ["课程结构", "4 个模块 · 20 个单元"], ["合格线", "每个单元不低于 80%"], ["学习方式", "免费、在线、自定进度"]], "btn": "ANSSI 课程介绍", "modules": "4 个模块", "modulesNote": "模块和单元标题取自 ANSSI 官方课程（已翻译，鼠标悬停可见法语原文）。", "module": "模块", "unit": "单元", "unitsCount": "5 个单元", "unitsHead": "5 个单元", "linked": "BTS SIO 能力：", "compsNote": "与本慕课相关联的 BTS SIO 能力。点击某个模块即可在上方列表中展开。"}, "modules": [{"title": "信息系统安全概览", "desc": "打好基础：高度互联的世界及其风险、网络安全的参与者、网络空间的保护以及安全的黄金法则。", "units": ["高度互联的数字世界", "高风险的世界", "网络安全的参与者", "保护网络空间", "安全的黄金法则"]}, {"title": "身份认证安全", "desc": "了解如何在网上证明身份、针对密码的攻击、如何设置和管理密码，并初步接触密码学。", "units": ["身份认证的原理", "针对密码的攻击", "保护好你的密码", "管理你的密码", "进阶：密码学基础知识"]}, {"title": "互联网安全", "desc": "养成良好习惯：下载的文件、网页浏览、电子邮件，以及网络连接的运作方式。", "units": ["互联网是什么？", "来自互联网的文件", "网页浏览", "电子邮件", "进阶：网络连接的幕后"]}, {"title": "工作终端与移动办公安全", "desc": "保护办公室、家中和出行时的设备：工作终端、家庭网络、联网设备、移动办公以及用途分离。", "units": ["工作终端的安全", "家庭网络", "家中的联网设备", "移动办公", "进阶：用途分离"]}], "why": {"3.1": "加密、移动办公与用途分离：保护个人数据和工作数据。", "3.2": "身份认证、强密码与访问管理：保护组织的登录凭据。", "3.3": "保护工作终端、网络、联网设备和移动设备；培养良好的用户习惯。", "3.4": "威胁、参与者与黄金法则；面对可疑文件、浏览和邮件时的应对反应。", "3.5": "密码学与网络连接的运作方式：保护 Web 应用的有用基础。"}},
  ja: {"ui": {"cert": "私の修了証", "slotHint": "ここに修了証の画像を追加してください", "slotFile": "想定するファイル名：", "certAlt": "SecNumAcadémie 修了証 — Lucas Debruyne", "certOpen": "修了証を原寸で開く", "intro": "SecNumAcadémie は、ANSSI（フランス国家サイバーセキュリティ庁）が提供する、サイバーセキュリティ入門のための無料MOOCです。5つのユニットからなる4つのモジュールで構成され、動画、テキスト講義、ケーススタディ、グッドプラクティス、クイズが含まれます。すべてのユニットで80％以上の成績を収めると修了証が発行されます。", "facts": [["発行機関", "ANSSI"], ["構成", "4モジュール · 20ユニット"], ["合格基準", "各ユニット80％以上"], ["受講方法", "無料・オンライン・自分のペースで"]], "btn": "ANSSIによる紹介", "modules": "4つのモジュール", "modulesNote": "モジュールとユニットのタイトルはANSSIの公式プログラムから引用（翻訳済み。カーソルを合わせるとフランス語の原文）。", "module": "モジュール", "unit": "ユニット", "unitsCount": "5ユニット", "unitsHead": "5つのユニット", "linked": "BTS SIOのコンピテンシー：", "compsNote": "このMOOCに関連づけたBTS SIOのコンピテンシー。モジュールをクリックすると上の一覧で開きます。"}, "modules": [{"title": "情報システムセキュリティ概論", "desc": "基礎づくり：超接続社会とそのリスク、サイバーセキュリティの担い手、サイバー空間の保護、セキュリティの鉄則。", "units": ["超接続のデジタル社会", "リスクの高い世界", "サイバーセキュリティの担い手", "サイバー空間を守る", "セキュリティの鉄則"]}, {"title": "認証のセキュリティ", "desc": "オンラインで本人を証明する仕組み、パスワードへの攻撃、パスワードの選び方と管理、そして暗号の入門。", "units": ["認証の原則", "パスワードへの攻撃", "パスワードを安全にする", "パスワードを管理する", "発展：暗号の基礎知識"]}, {"title": "インターネットのセキュリティ", "desc": "良い習慣を身につける：ダウンロードしたファイル、ウェブ閲覧、電子メール、そしてウェブ接続の仕組み。", "units": ["インターネットとは何か", "インターネットから来るファイル", "ウェブ閲覧", "電子メール", "発展：ウェブ接続の舞台裏"]}, {"title": "業務端末とモバイル利用のセキュリティ", "desc": "職場でも自宅でも外出先でも機器を守る：業務端末、家庭内ネットワーク、接続された機器、モビリティ、用途の分離。", "units": ["業務端末のセキュリティ", "家庭内ネットワーク", "家庭内の接続機器", "モビリティ", "発展：用途の分離"]}], "why": {"3.1": "暗号化、モビリティ、用途の分離：個人データと業務データを守る。", "3.2": "認証、強固なパスワード、アクセス管理：組織の認証情報を守る。", "3.3": "業務端末、ネットワーク、接続機器、モバイル機器の保護と、利用者の適切な使い方。", "3.4": "脅威、担い手、鉄則、そして不審なファイル・閲覧・メールへの対応。", "3.5": "暗号とウェブ接続の仕組み：ウェブアプリケーションを守るための基礎。"}},
  ru: {"ui": {"cert": "МОЙ СЕРТИФИКАТ", "slotHint": "Добавьте здесь изображение сертификата", "slotFile": "Ожидаемое имя файла:", "certAlt": "Сертификат об окончании SecNumAcadémie — Lucas Debruyne", "certOpen": "Открыть сертификат в полном размере", "intro": "SecNumAcadémie — бесплатный MOOC от ANSSI (французского национального агентства кибербезопасности) для знакомства с кибербезопасностью. Он состоит из 4 модулей по 5 разделов: видео, текстовые уроки, разбор случаев, лучшие практики и тесты. Сертификат выдаётся, когда все разделы пройдены не менее чем на 80 %.", "facts": [["ВЫДАЁТ", "ANSSI"], ["ФОРМАТ", "4 модуля · 20 разделов"], ["ПРОХОДНОЙ БАЛЛ", "Не менее 80 % в каждом разделе"], ["ДОСТУП", "Бесплатно, онлайн, в удобном темпе"]], "btn": "ПРЕЗЕНТАЦИЯ ANSSI", "modules": "4 МОДУЛЯ", "modulesNote": "Названия модулей и разделов взяты из официальной программы ANSSI (переведены; при наведении — оригинал на французском).", "module": "Модуль", "unit": "Раздел", "unitsCount": "5 разделов", "unitsHead": "5 разделов", "linked": "Компетенции BTS SIO:", "compsNote": "Компетенции BTS SIO, связанные с этим MOOC. Щелчок по модулю открывает его в списке выше."}, "modules": [{"title": "Обзор безопасности информационных систем", "desc": "Закладываем основу: гиперсвязанный мир и его риски, участники кибербезопасности, защита киберпространства и золотые правила безопасности.", "units": ["Гиперсвязанный цифровой мир", "Мир высоких рисков", "Участники кибербезопасности", "Защита киберпространства", "Золотые правила безопасности"]}, {"title": "Безопасность аутентификации", "desc": "Как подтверждать личность в сети, какие бывают атаки на пароли, как их выбирать и управлять ими, плюс введение в криптографию.", "units": ["Принципы аутентификации", "Атаки на пароли", "Защита своего пароля", "Управление паролями", "Углубление: основы криптографии"]}, {"title": "Безопасность в интернете", "desc": "Вырабатываем правильные привычки: загружаемые файлы, веб-серфинг, электронная почта и устройство веб-соединения.", "units": ["Интернет: что это такое?", "Файлы из интернета", "Веб-серфинг", "Электронная почта", "Углубление: что скрывается за веб-соединением"]}, {"title": "Безопасность рабочего места и мобильность", "desc": "Защита своих устройств в офисе, дома и в поездках: рабочее место, домашняя сеть, подключённые устройства, мобильность и разделение сфер использования.", "units": ["Безопасность рабочего места", "Домашняя сеть", "Подключённые устройства в доме", "Мобильность", "Углубление: разделение сфер использования"]}], "why": {"3.1": "Шифрование, мобильность и разделение сфер использования: защита личных и рабочих данных.", "3.2": "Аутентификация, надёжные пароли и управление доступом: защита учётных данных организации.", "3.3": "Защита рабочего места, сети, подключённых и мобильных устройств; правильные привычки пользователей.", "3.4": "Угрозы, участники и золотые правила; реакция на подозрительные файлы, веб-серфинг и почту.", "3.5": "Криптография и устройство веб-соединения: полезная основа для защиты веб-приложения."}},
  hi: {"ui": {"cert": "मेरा प्रमाणपत्र", "slotHint": "अपने प्रमाणपत्र की छवि यहाँ जोड़ें", "slotFile": "अपेक्षित फ़ाइल नाम:", "certAlt": "SecNumAcadémie पूर्णता प्रमाणपत्र — Lucas Debruyne", "certOpen": "प्रमाणपत्र को पूरे आकार में खोलें", "intro": "SecNumAcadémie, ANSSI (फ़्रांस की राष्ट्रीय साइबर सुरक्षा एजेंसी) का निःशुल्क MOOC है, जो साइबर सुरक्षा से परिचय कराता है। इसमें 5-5 इकाइयों वाले 4 मॉड्यूल हैं: वीडियो, लिखित पाठ, केस स्टडी, अच्छे अभ्यास और क्विज़। सभी इकाइयों में कम से कम 80 % अंक पाने पर प्रमाणपत्र दिया जाता है।", "facts": [["जारीकर्ता", "ANSSI"], ["स्वरूप", "4 मॉड्यूल · 20 इकाइयाँ"], ["उत्तीर्ण अंक", "प्रत्येक इकाई में कम से कम 80 %"], ["पहुँच", "निःशुल्क, ऑनलाइन, अपनी गति से"]], "btn": "ANSSI का परिचय", "modules": "4 मॉड्यूल", "modulesNote": "मॉड्यूल और इकाइयों के शीर्षक ANSSI के आधिकारिक कार्यक्रम से लिए गए हैं (अनूदित; फ़्रेंच मूल देखने के लिए कर्सर रखें)।", "module": "मॉड्यूल", "unit": "इकाई", "unitsCount": "5 इकाइयाँ", "unitsHead": "5 इकाइयाँ", "linked": "BTS SIO की दक्षताएँ:", "compsNote": "इस MOOC से जुड़ी BTS SIO की दक्षताएँ। किसी मॉड्यूल पर क्लिक करने से वह ऊपर की सूची में खुल जाता है।"}, "modules": [{"title": "सूचना प्रणाली सुरक्षा का अवलोकन", "desc": "बुनियाद तैयार करना: अति-जुड़ी दुनिया और उसके जोखिम, साइबर सुरक्षा के प्रमुख पक्ष, साइबरस्पेस की सुरक्षा और सुरक्षा के सुनहरे नियम।", "units": ["अति-जुड़ी डिजिटल दुनिया", "उच्च जोखिम वाली दुनिया", "साइबर सुरक्षा के प्रमुख पक्ष", "साइबरस्पेस की सुरक्षा", "सुरक्षा के सुनहरे नियम"]}, {"title": "प्रमाणीकरण की सुरक्षा", "desc": "ऑनलाइन पहचान कैसे सिद्ध की जाती है, पासवर्ड पर होने वाले हमले, उन्हें कैसे चुनें और सँभालें, साथ में क्रिप्टोग्राफ़ी का परिचय।", "units": ["प्रमाणीकरण के सिद्धांत", "पासवर्ड पर हमले", "अपना पासवर्ड सुरक्षित करना", "अपने पासवर्ड सँभालना", "और आगे: क्रिप्टोग्राफ़ी की बुनियादी बातें"]}, {"title": "इंटरनेट पर सुरक्षा", "desc": "अच्छी आदतें अपनाना: डाउनलोड की गई फ़ाइलें, वेब ब्राउज़िंग, ईमेल और वेब कनेक्शन की कार्यप्रणाली।", "units": ["इंटरनेट क्या है?", "इंटरनेट से आने वाली फ़ाइलें", "वेब ब्राउज़िंग", "ईमेल", "और आगे: वेब कनेक्शन के पर्दे के पीछे"]}, {"title": "कार्य-स्टेशन की सुरक्षा और मोबिलिटी", "desc": "दफ़्तर, घर और यात्रा में अपने उपकरणों को सुरक्षित रखना: कार्य-स्टेशन, घरेलू नेटवर्क, कनेक्टेड उपकरण, मोबिलिटी और उपयोगों को अलग रखना।", "units": ["कार्य-स्टेशन की सुरक्षा", "घरेलू नेटवर्क", "घर में कनेक्टेड उपकरण", "मोबिलिटी", "और आगे: उपयोगों को अलग रखना"]}], "why": {"3.1": "एन्क्रिप्शन, मोबिलिटी और उपयोगों को अलग रखना: व्यक्तिगत और व्यावसायिक डेटा की सुरक्षा।", "3.2": "प्रमाणीकरण, मज़बूत पासवर्ड और एक्सेस प्रबंधन: संगठन के क्रेडेंशियल की सुरक्षा।", "3.3": "कार्य-स्टेशन, नेटवर्क, कनेक्टेड उपकरणों और मोबाइल उपकरणों की सुरक्षा; उपयोगकर्ताओं की अच्छी आदतें।", "3.4": "ख़तरे, प्रमुख पक्ष और सुनहरे नियम; संदिग्ध फ़ाइलों, ब्राउज़िंग और ईमेल के प्रति सजगता।", "3.5": "क्रिप्टोग्राफ़ी और वेब कनेक्शन की कार्यप्रणाली: वेब एप्लिकेशन को सुरक्षित करने की उपयोगी बुनियाद।"}},
  ko: {"ui": {"cert": "나의 수료증", "slotHint": "여기에 수료증 이미지를 추가하세요", "slotFile": "예상 파일 이름:", "certAlt": "SecNumAcadémie 수료증 — Lucas Debruyne", "certOpen": "수료증 원본 크기로 열기", "intro": "SecNumAcadémie는 ANSSI(프랑스 국가 사이버보안청)가 제공하는 사이버 보안 입문용 무료 MOOC입니다. 각 5개 유닛으로 이루어진 4개 모듈로 구성되며, 동영상, 텍스트 강의, 사례 연구, 모범 사례, 퀴즈가 포함됩니다. 모든 유닛을 80% 이상으로 통과하면 수료증이 발급됩니다.", "facts": [["발급 기관", "ANSSI"], ["구성", "4개 모듈 · 20개 유닛"], ["합격 기준", "각 유닛 80% 이상"], ["이용 방법", "무료, 온라인, 자기 속도대로"]], "btn": "ANSSI 소개 페이지", "modules": "4개 모듈", "modulesNote": "모듈과 유닛 제목은 ANSSI 공식 프로그램에서 가져왔습니다(번역본, 마우스를 올리면 프랑스어 원문).", "module": "모듈", "unit": "유닛", "unitsCount": "5개 유닛", "unitsHead": "5개 유닛", "linked": "BTS SIO 역량:", "compsNote": "이 MOOC와 연결된 BTS SIO 역량입니다. 모듈을 클릭하면 위 목록에서 열립니다."}, "modules": [{"title": "정보시스템 보안 개요", "desc": "기초 다지기: 초연결 세계와 그 위험, 사이버 보안의 주체들, 사이버 공간 보호, 보안의 황금률.", "units": ["초연결 디지털 세계", "위험이 큰 세계", "사이버 보안의 주체들", "사이버 공간 보호하기", "보안의 황금률"]}, {"title": "인증 보안", "desc": "온라인에서 신원을 증명하는 방법, 비밀번호 공격, 비밀번호 선택과 관리, 그리고 암호학 입문.", "units": ["인증의 원리", "비밀번호 공격", "비밀번호 안전하게 만들기", "비밀번호 관리하기", "더 나아가기: 암호학 기초"]}, {"title": "인터넷 보안", "desc": "좋은 습관 기르기: 내려받은 파일, 웹 탐색, 이메일, 그리고 웹 연결의 작동 방식.", "units": ["인터넷이란 무엇인가?", "인터넷에서 온 파일", "웹 탐색", "이메일", "더 나아가기: 웹 연결의 이면"]}, {"title": "업무용 단말과 모바일 환경 보안", "desc": "사무실, 집, 이동 중에 기기 보호하기: 업무용 단말, 가정 네트워크, 연결된 기기, 모빌리티, 용도 분리.", "units": ["업무용 단말 보안", "가정 네트워크", "집 안의 연결된 기기", "모빌리티", "더 나아가기: 용도 분리"]}], "why": {"3.1": "암호화, 모빌리티, 용도 분리: 개인 데이터와 업무 데이터 보호.", "3.2": "인증, 강력한 비밀번호, 접근 관리: 조직의 자격 증명 보호.", "3.3": "업무용 단말, 네트워크, 연결된 기기, 모바일 기기 보호와 올바른 사용 습관.", "3.4": "위협, 주체, 황금률, 그리고 의심스러운 파일·탐색·이메일에 대한 대응.", "3.5": "암호학과 웹 연결의 작동 방식: 웹 애플리케이션을 보호하기 위한 유용한 기초."}},
};
 
// Compétences du BTS SIO reliées au MOOC : id → [[index du module, [index des unités]], ...]  (indices à partir de 0)
const SNA_MAP = {
  "3.1": [[1, [4]], [3, [3, 4]]],
  "3.2": [[1, [0, 1, 2, 3]]],
  "3.3": [[2, [1]], [3, [0, 1, 2, 3, 4]]],
  "3.4": [[0, [1, 2, 3, 4]], [2, [0, 2, 3]]],
  "3.5": [[1, [4]], [2, [4]]],
};
 
// ─── Rendu ────────────────────────────────────────────────────────────────────
function snaLoadCertificate(holder, slot, alt, openLabel){
  let i = 0;
  const tryNext = () => {
    if (i >= SNA_CERT_FILES.length) return; // aucune image trouvée : l'encart reste affiché
    const src = SNA_CERT_FILES[i++];
    const img = new Image();
    img.onload = () => {
      const a = document.createElement('a');
      a.className = 'sna-cert-link';
      a.href = src; a.target = '_blank'; a.rel = 'noopener'; a.title = openLabel;
      img.className = 'sna-cert-img'; img.alt = alt;
      a.appendChild(img);
      if (slot.parentNode === holder) holder.replaceChild(a, slot);
    };
    img.onerror = tryNext;
    img.src = src;
  };
  tryNext();
}
 
function renderSNA(){
  const root = document.getElementById('sna-root');
  if (!root) return;
  const lang = getLang();
  const X = SNA_TXT[lang] || SNA_TXT.en;   // repli sur l'anglais si une langue est ajoutée plus tard
  const F = SNA_TXT.fr;
  const T = THM_TEXT[lang] || THM_TEXT.fr;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  root.innerHTML = '';
 
  const section = (title, alt) => {
    const s = root.appendChild(el('section', alt ? 'alt' : ''));
    const inner = s.appendChild(el('div', 'section-inner'));
    inner.appendChild(el('h2', 'section-title', title));
    return inner;
  };
 
  // 1. Attestation + présentation du MOOC
  const intro = section(X.ui.cert);
  const block = intro.appendChild(el('div', 'stage-block sna-block'));
 
  const photo = block.appendChild(el('div', 'stage-photo'));
  const slot = photo.appendChild(el('div', 'photo-slot'));
  const cam = slot.appendChild(el('div', 'pixel-icon icon-lg'));
  cam.setAttribute('data-icon', 'camera');
  slot.appendChild(el('span', '', X.ui.slotHint));
  slot.appendChild(el('span', 'sna-file-label', X.ui.slotFile));
  slot.appendChild(el('span', 'sna-file', SNA_CERT_FILES[0]));
  snaLoadCertificate(photo, slot, X.ui.certAlt, X.ui.certOpen);
 
  const text = block.appendChild(el('div', 'stage-text'));
  text.appendChild(el('p', '', X.ui.intro));
  const facts = text.appendChild(el('ul', 'stage-facts'));
  X.ui.facts.forEach(([k, v]) => {
    const li = facts.appendChild(el('li'));
    li.appendChild(el('b', '', k + ' : '));
    li.appendChild(document.createTextNode(v));
  });
  const cta = text.appendChild(el('a', 'cta-button thm-cta', X.ui.btn));
  cta.href = SNA_URL; cta.target = '_blank'; cta.rel = 'noopener';
 
  // Inverse du mapping : module → compétences qui s'y réfèrent
  const skillsOfModule = (mi) => Object.keys(SNA_MAP).filter(id => SNA_MAP[id].some(([m]) => m === mi));
  const flat = THM_SKILLS.flat();
  const skillName = (id) => T.skills[flat.indexOf(id)];
 
  // 2. Les 4 modules
  const mods = section(X.ui.modules, true);
  mods.appendChild(el('p', '', X.ui.modulesNote));
  X.modules.forEach((m, mi) => {
    const Fm = F.modules[mi];
    const card = mods.appendChild(el('details', 'route-sign thm-card'));
    card.id = 'module-' + (mi + 1);
    if (mi === 0) card.open = true;
 
    const sum = card.appendChild(el('summary'));
    const h = sum.appendChild(el('h3', '', X.ui.module + ' ' + (mi + 1) + ' — ' + m.title));
    h.title = Fm.title;
 
    const meta = card.appendChild(el('div', 'thm-meta'));
    meta.appendChild(el('span', 'tag', X.ui.unitsCount));
    meta.appendChild(el('span', 'tag', '≥ 80 %'));
    const ids = skillsOfModule(mi);
    if (ids.length) {
      meta.appendChild(el('span', 'tag', X.ui.linked));
      ids.forEach(id => { const tg = meta.appendChild(el('span', 'tag lv-i', id)); tg.title = skillName(id); });
    }
 
    card.appendChild(el('p', '', m.desc));
    card.appendChild(el('h4', 'oc-part', X.ui.unitsHead));
    const grid = card.appendChild(el('ul', 'item-list'));
    m.units.forEach((u, ui) => {
      const li = grid.appendChild(el('li', 'item-row thm-room'));
      li.title = Fm.units[ui];
      li.appendChild(el('span', 'thm-name', X.ui.unit + ' ' + (ui + 1) + ' — ' + u));
    });
  });
 
  // 3. Compétences du BTS SIO (bloc 3), seulement celles qui ont un module relié
  const comps = section(T.ui[3]);
  comps.appendChild(el('p', '', X.ui.compsNote));
  const bloc3 = T.blocks[2].replace(/\s*[(（][^)）]*[)）]\s*$/, '') + ' (SLAM · SISR)';
  comps.appendChild(el('h3', 'thm-block', bloc3));
  const path = comps.appendChild(el('div', 'route-path'));
  THM_SKILLS[2].filter(id => SNA_MAP[id]).forEach(id => {
    const card = path.appendChild(el('div', 'route-stop')).appendChild(el('div', 'route-sign'));
    card.appendChild(el('h3', '', id + ' — ' + skillName(id)));
    if (X.why[id]) card.appendChild(el('p', '', X.why[id]));
    const ul = card.appendChild(el('ul', 'thm-proofs'));
    SNA_MAP[id].forEach(([mi, units]) => {
      const li = ul.appendChild(el('li'));
      const a = li.appendChild(el('a', '', X.ui.module + ' ' + (mi + 1) + ' — ' + X.modules[mi].title));
      a.href = '#module-' + (mi + 1);
      a.title = F.modules[mi].title;
      a.addEventListener('click', () => { const d = document.getElementById('module-' + (mi + 1)); if (d) d.open = true; });
      li.appendChild(document.createTextNode(' : ' + units.map(u => X.ui.unit + ' ' + (u + 1) + ' (' + X.modules[mi].units[u] + ')').join(' · ')));
    });
  });
 
  renderIcons();
  decorateLinks();
}
 
onReady(() => {
  renderSNA();
  new MutationObserver(renderSNA).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
});
