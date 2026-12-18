// Page SecNumAcadémie. Réutilise script.js (getLang, onReady, renderIcons, decorateLinks)
// et tryhackme-v3.js (THM_TEXT, THM_SKILLS : blocs et compétences du BTS SIO, déjà traduits en 12 langues).
// Les textes propres à cette page existent en français et en anglais ; les autres langues affichent l'anglais
// (les noms des compétences du BTS, eux, restent traduits dans les 12 langues).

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
  const X = SNA_TXT[lang] || SNA_TXT.en;   // français ou anglais (repli anglais)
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
