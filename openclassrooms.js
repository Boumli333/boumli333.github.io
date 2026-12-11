// Page OpenClassrooms. Réutilise script.js (getLang, t, onReady, badgeSVG, decorateLinks)
// et tryhackme-v3.js (THM_TEXT, THM_SKILLS, THM_LEVELS : blocs et compétences du BTS SIO, déjà traduits).

// Cours suivis. Titres officiels en français (fr) + traduction (en, utilisée pour les autres langues).
const OC_COURSES = [
  {
    url: "https://openclassrooms.edu/fr/courses/1603881-creez-votre-site-web-avec-html5-et-css3",
    hours: 15, level: 1,
    fr: {
      title: "Créez votre site web avec HTML5 et CSS3",
      goals: ["Maîtriser les bases de HTML5", "Mettre en forme des pages web avec CSS3", "Agencer le contenu de pages web", "Utiliser des fonctionnalités avancées de HTML et CSS"],
      parts: [
        { t: "Maîtrisez les bases de HTML5", ch: ["Comprenez la différence entre HTML et CSS", "Créez votre première page web en HTML", "Organisez votre texte", "Créez un lien hypertexte en HTML", "Insérez des images"] },
        { t: "Mettez en forme vos pages web avec CSS3", ch: ["Intégrez le CSS dans la page HTML", "Changez l'apparence du texte", "Ajoutez de la couleur et un fond", "Créez des bordures et des ombres", "Créez des apparences dynamiques"] },
        { t: "Agencez le contenu de vos pages", ch: ["Structurez votre page", "Découvrez le modèle des boîtes", "Faites votre mise en page avec Flexbox", "Découvrez les bases de CSS Grids", "Abordez d'autres techniques de mise en page"] },
        { t: "Utilisez des fonctionnalités avancées de HTML et CSS", ch: ["Ajoutez des tableaux", "Créez des formulaires", "Finalisez un formulaire et ajoutez un bouton d'envoi", "Utilisez le responsive design avec les Media Queries", "Allez plus loin"] },
      ],
    },
    en: {
      title: "Build your website with HTML5 and CSS3",
      goals: ["Master the basics of HTML5", "Style web pages with CSS3", "Lay out web page content", "Use advanced HTML and CSS features"],
      parts: [
        { t: "Master the basics of HTML5", ch: ["Understand the difference between HTML and CSS", "Create your first web page in HTML", "Organize your text", "Create a hyperlink in HTML", "Insert images"] },
        { t: "Style your web pages with CSS3", ch: ["Add CSS to the HTML page", "Change the appearance of text", "Add color and a background", "Create borders and shadows", "Create dynamic appearances"] },
        { t: "Lay out your page content", ch: ["Structure your page", "Discover the box model", "Lay out your page with Flexbox", "Discover the basics of CSS Grids", "Explore other layout techniques"] },
        { t: "Use advanced HTML and CSS features", ch: ["Add tables", "Create forms", "Finalize a form and add a submit button", "Use responsive design with Media Queries", "Go further"] },
      ],
    },
  },
  {
    url: "https://openclassrooms.edu/fr/courses/4087076-testez-fonctionnellement-votre-application-php-symfony",
    hours: 6, level: 2,
    fr: {
      title: "Testez fonctionnellement votre application PHP Symfony",
      goals: ["Implémenter des tests fonctionnels au travers des composants offerts par Symfony"],
      parts: [
        { t: "Implémentez des tests fonctionnels", ch: ["Découvrez le principe d’un test fonctionnel", "Implémentez vos premiers tests fonctionnels", "Interagissez avec votre application lors des tests", "Testez votre application avec d’autres librairies"] },
      ],
    },
    en: {
      title: "Functionally test your PHP Symfony application",
      goals: ["Implement functional tests with the components provided by Symfony"],
      parts: [
        { t: "Implement functional tests", ch: ["Discover the principle of a functional test", "Implement your first functional tests", "Interact with your application during tests", "Test your application with other libraries"] },
      ],
    },
  },
];

// Classement par compétence du BTS SIO : "id" -> [[cours, partie], ...]
// 1.3 Développer la présence en ligne · 2.1 Concevoir et développer une solution applicative · 2.2 Maintenance corrective ou évolutive
const OC_MAP = {
  "1.3": [[0, 0], [0, 1], [0, 2], [0, 3]],
  "2.1": [[0, 2], [0, 3], [1, 0]],
  "2.2": [[1, 0]],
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
  const key = lang === 'fr' ? 'fr' : 'en';
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const partLabel = (n) => (lang === 'zh' ? U[5] + ' ' + n + ' 部分' : U[5] + ' ' + n);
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

  // Cours : panneaux dépliables, parties et chapitres
  const courses = section(U[1] + ' (' + OC_COURSES.length + ')', true);
  courses.appendChild(el('p', '', U[7]));
  OC_COURSES.forEach((c, ci) => {
    const L = c[key], F = c.fr;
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
    L.goals.forEach(g => goals.appendChild(el('li', '', g)));
    L.parts.forEach((p, pi) => {
      const ph = card.appendChild(el('h4', 'oc-part', partLabel(pi + 1) + ' — ' + p.t));
      ph.title = F.parts[pi].t;
      const grid = card.appendChild(el('ul', 'item-list'));
      p.ch.forEach((chTitle, k) => {
        const li = grid.appendChild(el('li', 'item-row thm-room'));
        li.title = F.parts[pi].ch[k];
        li.appendChild(el('span', 'thm-name', chTitle));
      });
    });
  });

  // Compétences du BTS SIO : seulement celles qui ont un cours relié, rangées par bloc
  const comps = section(T.ui[3]);
  const flat = THM_SKILLS.flat();
  THM_SKILLS.forEach((ids, b) => {
    const used = ids.filter(id => OC_MAP[id]);
    if (!used.length) return;
    comps.appendChild(el('h3', 'thm-block', T.blocks[b]));
    const path = comps.appendChild(el('div', 'route-path'));
    used.forEach(id => {
      const card = path.appendChild(el('div', 'route-stop')).appendChild(el('div', 'route-sign'));
      card.appendChild(el('h3', '', id + ' — ' + T.skills[flat.indexOf(id)]));
      const ul = card.appendChild(el('ul', 'thm-proofs'));
      OC_MAP[id].forEach(([ci, pi]) => {
        const c = OC_COURSES[ci];
        const li = ul.appendChild(el('li'));
        const a = li.appendChild(el('a', '', c[key].title));
        a.href = c.url; a.target = '_blank'; a.rel = 'noopener';
        li.appendChild(document.createTextNode(' : ' + c[key].parts[pi].t));
      });
    });
  });
  decorateLinks();
}

onReady(() => {
  renderOC();
  new MutationObserver(renderOC).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
});
