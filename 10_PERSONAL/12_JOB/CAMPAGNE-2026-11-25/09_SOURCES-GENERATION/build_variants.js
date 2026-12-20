// Couche de style du modèle général (CV Exhorte BABOKA MBOUMBA) — docx-js 9.x
// Usage : WORDLIKE=0|1 node build_model.js <dossier_sortie> [id_cv]
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, Tab, ImageRun,
  AlignmentType, LevelFormat, BorderStyle, TabStopType, UnderlineType, LineRuleType,
} = require("docx");

const OUTDIR = process.argv[2] || "/mnt/user-data/outputs/cv-par-cible";
const ONLY = process.argv[3] || null;

// ---------- Mise en page ----------
const PAGE_W = 11906;
const MARGIN_LR = 794;
const MARGIN_TB = 640;
const CONTENT_W = PAGE_W - 2 * MARGIN_LR;
const FONT = "Calibri";
// MODÈLE GÉNÉRAL (20 oct. 2026) : tout le texte à 9,5 pt, noir ; gris 595959 pour dates / sous-lignes ;
// bleu marine 1F3864 uniquement pour les puces ; liens 0563C1 ; trait de titre D1D1D1 de 1,5 pt.
const BODY = 19;
const SMALL = 19;
const ACCENT = "1F3864";
const MUTED = "595959";
const LINK = "0563C1";
const RULE = "D1D1D1";
const LINE = 276; // interligne 1,15
const HEAD_BEFORE = 240; // espace avant un titre de section (≈ 12 pt)
// Contrôle de mise en page avec LibreOffice : il arrondit la hauteur de ligne simple au point supérieur (12 pt au lieu de 11,6 pt pour
// Calibri 9,5 pt) et surestime donc l'interligne 1,15 de ≈ 3,5 %. WORDLIKE=1 produit une variante de contrôle (non livrée) dont les
// interlignes « exacts » reprennent les hauteurs de Word : corps 13,34 pt, titre 12,3 pt, coordonnées 11,7 pt.
const WORDLIKE = process.env.WORDLIKE === "1";
const sp = (auto, exact) => (WORDLIKE ? { line: exact, lineRule: LineRuleType.EXACT } : { line: auto, lineRule: LineRuleType.AUTO });
const NB = " ";

let L = "fr"; // langue courante : "fr" | "en"
const LANGV = () => ({ value: L === "fr" ? "fr-FR" : "en-GB" });
const T = (o) => (typeof o === "string" ? o : o[L]);
const colon = () => (L === "fr" ? NB + ": " : ": ");
// Typographie française : espace insécable avant ; : ! ? et dans « »
const typo = (s) =>
  L === "fr" ? s.replace(/ ([;:!?»])/g, NB + "$1").replace(/(«) /g, "$1" + NB) : s;

// ---------- Helpers ----------
const run = (text, opts = {}) =>
  new TextRun({ text: typo(text), font: FONT, size: BODY, language: LANGV(), ...opts });

const link = (text, url, { noUnderline = false, ...opts } = {}) =>
  new ExternalHyperlink({
    link: url,
    children: [run(text, { color: LINK, ...(noUnderline ? {} : { underline: { type: UnderlineType.SINGLE } }), ...opts })],
  });

const heading = (text) =>
  new Paragraph({
    spacing: { before: HEAD_BEFORE, after: 0, ...sp(242, 246) },
    keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: RULE, space: 0 } },
    children: [run(text.toUpperCase(), { bold: true, size: 20, characterSpacing: 20 })],
  });

const entry = (left, right) =>
  new Paragraph({
    spacing: { before: 0, after: 0 },
    keepNext: true,
    tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W }],
    children: [
      ...(Array.isArray(left) ? left : [run(left, { bold: true })]),
      new TextRun({ children: [new Tab(), typo(right)], font: FONT, size: SMALL, color: MUTED, language: LANGV() }),
    ],
  });

const sub = (children, { italic = false } = {}) =>
  new Paragraph({
    spacing: { before: 0, after: 0 },
    keepNext: true,
    children: (Array.isArray(children) ? children : [children]).map((c) =>
      typeof c === "string" ? run(c, { italics: italic, color: MUTED, size: SMALL }) : c
    ),
  });

const bullet = (children) =>
  new Paragraph({
    numbering: { reference: "puces", level: 0 },
    spacing: { before: 0, after: 0 },
    children: (Array.isArray(children) ? children : [children]).map((c) => (typeof c === "string" ? run(c) : c)),
  });

const labeled = (label, text) =>
  new Paragraph({
    spacing: { before: 0, after: 0 },
    children: [run(label + colon(), { bold: true }), run(text)],
  });

const detail = (label, text) =>
  new Paragraph({
    spacing: { before: 0, after: 0 },
    children: [run(label + colon(), { bold: true }), run(text, {})],
  });

const para = (text) =>
  new Paragraph({ spacing: { before: 0, after: 0 }, children: [run(text)] });

const sep = () => run("  |  ");   // Code | Démo ; Langues | Centres d’intérêt
const sep1 = () => run(" | ");    // ligne de pile technique | lien GitHub

const bullets = (dict, keys) =>
  keys.map((k) => bullet(T(typeof k === "string" ? dict[k] : k)));
const extraLines = (items) => items.map(({ label, text }) => labeled(T(label), T(text)));

// Langues et centres d'intérêt (une ligne)
const langLine = () =>
  new Paragraph({
    spacing: { before: 0, after: 0 },
    children: [
      run(T({ fr: "Langues", en: "Languages" }) + colon(), { bold: true }),
      ...(L === "fr"
        ? [run("français (langue maternelle), wolof, "), run("anglais", { bold: true }), run(" (intermédiaire)")]
        : [run("French (native), Wolof, "), run("English", { bold: true }), run(" (intermediate)")]),
      sep(),
      run(T({ fr: "Centres d’intérêt", en: "Interests" }) + colon(), { bold: true }),
      run(T({ fr: "course à pied, échecs", en: "running, chess" })),
    ],
  });
// ---------- Rubriques ----------
const HEAD = {
  profile: { fr: "Profil", en: "Profile" },
  skills: { fr: "Compétences techniques", en: "Technical skills" },
  exp: { fr: "Expérience professionnelle", en: "Professional experience" },
  proj: { fr: "Projets", en: "Projects" },
  edu: { fr: "Formation", en: "Education" },
  extra: { fr: "Formations complémentaires", en: "Additional training" },
  lang: { fr: "Langues et centres d’intérêt", en: "Languages and interests" },
};

// ---------- En-tête (modèle général) ----------
const ICONS = path.join(__dirname, "icons");
const icon = (name, pt, alt) =>
  new ImageRun({
    type: "png",
    data: fs.readFileSync(path.join(ICONS, name + ".png")),
    transformation: { width: pt / 0.75, height: pt / 0.75 }, // px à 96 dpi
    altText: { title: alt, description: alt, name: alt },
  });
const hair = () => new TextRun({ text: " ", font: FONT, size: 16 }); // ≈ 1,8 pt entre icône et texte
const gap = () => run("    ");                                         // ≈ 8,6 pt entre deux éléments
const item = (name, pt, alt, node) => [icon(name, pt, alt), hair(), node];

const header = (cv) => [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: sp(LINE, 562), children: [run("Exhorte BABOKA MBOUMBA", { bold: true, size: 40 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: sp(LINE, 337), children: [run(T(cv.titleLine), { size: 24 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: sp(LINE, 28), children: [run("", { size: 2 })] }), // espaceur 1 pt
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: sp(242, 234),
    children: [
      ...item("pin", 7.75, T({ fr: "Localisation", en: "Location" }), run(T({ fr: "Dakar, Sénégal", en: "Dakar, Senegal" }))), gap(),
      ...item("phone", 8.75, T({ fr: "Téléphone", en: "Phone" }), link("+221 78 711 79 99", "tel:+221787117999", { noUnderline: true })), gap(),
      ...item("envelope", 7.8, "E-mail", link("exhortemboumbaba@gmail.com", "mailto:exhortemboumbaba@gmail.com", { noUnderline: true })), gap(),
      ...item("github", 10.05, "GitHub", link("github.com/exhorte", "https://github.com/exhorte", { noUnderline: true })),
    ],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: sp(242, 234),
    children: [
      ...item("linkedin", 9.65, "LinkedIn", link("linkedin.com/in/exhorte-baboka-boumba", "https://www.linkedin.com/in/exhorte-baboka-boumba/", { noUnderline: true })), gap(),
      ...item("globe", 8.27, T({ fr: "Site web", en: "Website" }), link("exhorte.dev", "https://exhorte.dev/", { noUnderline: true })),
    ],
  }),
];

const SECTION = {
  profile: (cv) => [heading(T(HEAD.profile)), para(T(cv.profile), { after: 15 })],
  skills: (cv) => [heading(T(HEAD.skills)), ...cv.skills.map(([l, t]) => labeled(T(l), T(t)))],
  exp: (cv) => [heading(T(cv.expHeading || HEAD.exp)), ...cv.exp()],
  proj: (cv) => [heading(T(HEAD.proj)), ...cv.proj()],
  edu: (cv) => [heading(T(HEAD.edu)), ...cv.edu()],
  extra: (cv) => [heading(T(HEAD.extra)), ...extraLines(cv.extra)],
  lang: () => [heading(T(HEAD.lang)), langLine()],
};

function buildDoc(cv) {
  L = cv.lang;
  const children = [...header(cv)];
  for (const key of cv.order) children.push(...SECTION[key](cv));
  return new Document({
    creator: "Exhorte BABOKA MBOUMBA",
    lastModifiedBy: "Exhorte BABOKA MBOUMBA",
    title: T(cv.docTitle),
    subject: L === "fr" ? "Curriculum vitae" : "Curriculum vitae (resume)",
    keywords: cv.keywords,
    description: T(cv.docTitle),
    styles: { default: { document: { run: { font: FONT, size: BODY, language: LANGV() }, paragraph: { spacing: sp(LINE, 267) } } } },
    numbering: {
      config: [{
        reference: "puces",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 360, hanging: 360 } }, run: { color: ACCENT } },
        }],
      }],
    },
    sections: [{
      properties: { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: MARGIN_TB, bottom: MARGIN_TB, left: MARGIN_LR, right: MARGIN_LR } } },
      children,
    }],
  });
}
// docx embarque jszip : on le résout depuis le dossier du paquet docx (installation globale ou locale)
const JSZip = require(require.resolve("jszip", { paths: [path.dirname(require.resolve("docx"))] }));
async function uniqueDocPrIds(buf) {
  const zip = await JSZip.loadAsync(buf);
  let xml = await zip.file("word/document.xml").async("string");
  let n = 0;
  xml = xml.replace(/<wp:docPr id="\d+"/g, () => `<wp:docPr id="${++n}"`);
  zip.file("word/document.xml", xml);
  return zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
}

// ---------- Contenu : CV général à jour (portfolio), FR + EN ----------
// Toutes les phrases viennent des CV déjà vérifiés (cv-maitre-fr, cv-par-cible 02/06, Wizall retouché) ;
// aucun terme exclu (Multi-Agent Systems, Agent Orchestration, Human-in-the-Loop, Kubernetes, AI Agents, Tool Calling,
// Vercel AI SDK, AI Software Architect) ; FastAPI, Streamlit, Qdrant, Pinecone, LangChain, LangGraph non cités ;
// aucun chiffre du README de HRagentAssistant ; aucune disponibilité ; Trading OS (dépôt privé) non cité.
const B = (fr, en) => ({ fr, en });
const tt = (o) => T(o);

const repoLink = (name) => link("github.com/exhorte/" + name, "https://github.com/exhorte/" + name);
const hostLink = (host) => link(host, "https://" + host);

// « Code : … | Démo : … » (étiquettes en noir, liens en bleu souligné ; deux espaces autour de la barre)
const codeLine = (repos, demoHost) =>
  new Paragraph({
    spacing: { before: 0, after: 0 },
    children: [
      run("Code" + colon()),
      ...repos.flatMap((r, i) => (i ? [run(" · "), repoLink(r)] : [repoLink(r)])),
      ...(demoHost ? [sep(), run(tt(B("Démo", "Demo")) + colon()), hostLink(demoHost)] : []),
    ],
  });

// Ligne de présentation d’ExponentValue : phrase en gris italique, puis phrase courante en noir (comme dans le modèle)
const tagline = () =>
  new Paragraph({
    spacing: { before: 0, after: 0 },
    keepNext: true,
    children: [
      run(tt(B("Produits IA et automatisation pour les PME d’Afrique de l’Ouest", "AI and automation products for West African SMEs")), { italics: true, color: MUTED }),
      run(tt(B(". Produit phare : Vozel, dictée vocale desktop pour Windows.", ". Flagship product: Vozel, a desktop voice-dictation app for Windows."))),
    ],
  });

const stackLine = (s) => sub([s], { italic: true });

const GENERAL = {
  id: "general",
  docTitle: B("CV — Exhorte BABOKA MBOUMBA — Développeur Full-Stack & IA", "CV — Exhorte BABOKA MBOUMBA — Full-Stack & AI Developer"),
  keywords: "développeur full-stack, IA, LLM, RAG, Java, Spring Boot, React, Next.js, Python, Docker, Dakar",
  titleLine: B(
    "Développeur Full-Stack & IA — Spring Boot, React/Next.js, LLM et RAG",
    "Full-Stack & AI Developer — Spring Boot, React/Next.js, LLMs and RAG"
  ),
  profile: B(
    "Développeur full-stack et IA, titulaire d’une Licence Professionnelle en Génie Logiciel (ISI Dakar). Je conçois des applications de\u00a0bout\u00a0en\u00a0bout (microservices Java/Spring Boot, React/Next.js, PostgreSQL) et j’intègre l’IA dans des produits réels : reconnaissance vocale et LLM en local (Vozel), assistants RAG sourcés. Je recherche un premier poste ou un stage encadré, à Dakar.",
    "Full-stack and AI developer (Professional Bachelor’s degree in Software Engineering, ISI Dakar). I design applications end\u00a0to\u00a0end (Java/Spring Boot microservices, React/Next.js, PostgreSQL) and bring AI into real products: local speech recognition and LLMs (Vozel), RAG assistants with cited sources. I am looking for a first role or a supervised internship in Dakar."
  ),
  skills: [
    [B("IA & LLM", "AI & LLM"), B(
      "API LLM (Gemini, DeepSeek, OpenAI), RAG, prompt engineering, LLM local (ONNX Runtime), reconnaissance vocale",
      "LLM APIs (Gemini, DeepSeek, OpenAI), RAG, prompt engineering, local LLM (ONNX Runtime), speech recognition")],
    [B("Langages", "Languages"), B("Java, TypeScript, JavaScript, Python, C#, Rust, PHP, SQL, Dart", "Java, TypeScript, JavaScript, Python, C#, Rust, PHP, SQL, Dart")],
    [B("Backend", "Backend"), B(
      "Spring Boot, Spring Cloud, .NET, Laravel, Node.js, Django, API REST, microservices, Kafka, OAuth2, JWT, 2FA",
      "Spring Boot, Spring Cloud, .NET, Laravel, Node.js, Django, REST APIs, microservices, Kafka, OAuth2, JWT, 2FA")],
    [B("Frontend, mobile, desktop", "Frontend, mobile, desktop"), B(
      "React, Next.js, Tailwind CSS, shadcn/ui, Flutter, React Native (Expo), Tauri",
      "React, Next.js, Tailwind CSS, shadcn/ui, Flutter, React Native (Expo), Tauri")],
    [B("Données", "Data"), B("PostgreSQL, MySQL, MongoDB, Redis, SQLite, TimescaleDB, Prisma", "PostgreSQL, MySQL, MongoDB, Redis, SQLite, TimescaleDB, Prisma")],
    [B("DevOps & outils", "DevOps & tools"), B(
      "Docker, Docker Compose, CI/CD, Git/GitHub, Linux, Render, Vercel, Supabase",
      "Docker, Docker Compose, CI/CD, Git/GitHub, Linux, Render, Vercel, Supabase")],
  ],
  order: ["profile", "skills", "exp", "proj", "edu", "extra", "lang"],

  exp: () => [
    entry(tt(B("Fondateur & développeur principal — ExponentValue", "Founder & lead developer — ExponentValue")), tt(B("2026 – aujourd’hui", "2026 – present"))),
    tagline(),
    bullet(tt(B(
      "Application desktop Tauri 2 (Rust) et React/TypeScript (shadcn/ui), SQLite embarqué, suite de tests automatisés.",
      "Desktop app built with Tauri 2 (Rust) and React/TypeScript (shadcn/ui), embedded SQLite, automated test suite."))),
    bullet(tt(B(
      "Reconnaissance vocale en local (Parakeet-TDT) et option cloud multi-fournisseurs (Groq, OpenAI, Deepgram).",
      "Local speech recognition (Parakeet-TDT) with an optional multi-provider cloud mode (Groq, OpenAI, Deepgram)."))),
    bullet(tt(B(
      "LLM local Qwen2.5-1.5B quantifié en int4 (ONNX Runtime) ; hallucinations de chiffres corrigées via le décodage.",
      "Local Qwen2.5-1.5B LLM quantised to int4 (ONNX Runtime); number hallucinations fixed through decoding."))),
    bullet(tt(B(
      "Outil interne de chiffrage du ROI de projets IA (VAN, délai de retour, faisabilité), export PDF ; Next.js, Supabase.",
      "Internal tool that estimates the ROI of AI projects (NPV, payback, feasibility), PDF export; Next.js, Supabase."))),
    entry(tt(B("Développeur backend mobile — Mission freelance, Incogia Group", "Mobile backend developer (freelance) — Incogia Group")), tt(B("févr. 2026 – avr. 2026", "Feb 2026 – Apr 2026"))),
    bullet(tt(B(
      "Backend d’une application Android d’e-commerce et d’affiliation publiée sur Google Play (50+ utilisateurs actifs).",
      "Backend of an Android e-commerce and affiliate app published on Google Play (50+ active users)."))),
    bullet(tt(B(
      "Développement, déploiement, débogage, gestion des builds Gradle et intégration continue (CI/CD).",
      "Development, deployment, debugging, Gradle builds and continuous integration (CI/CD)."))),
  ],

  proj: () => [
    entry(tt(B("Tontyn — Plateforme web/mobile sécurisée de gestion des tontines", "Tontyn — Secure web/mobile platform for managing tontines (savings circles)")), tt(B("Projet de fin d’études · 2026", "Final-year project · 2026"))),
    stackLine("Java 17 · Spring Boot 3 · React 18 · Flutter · PostgreSQL · Docker · JWT/OTP · Gemini"),
    codeLine(["TontyneApp"], "tontyn-frontend.vercel.app"),
    bullet(tt(B(
      "Architecture 3-tiers exposant 56 endpoints REST : cycles de cotisation, bénéficiaires, reçus numériques.",
      "3-tier architecture exposing 56 REST endpoints: contribution cycles, beneficiaries, digital receipts."))),
    bullet(tt(B(
      "Authentification email + OTP (2FA), JWT et BCrypt ; score de fiabilité de paiement, relances et pénalités, assistant IA.",
      "Email + OTP authentication (2FA), JWT and BCrypt; payment reliability score, reminders and penalties, AI assistant."))),

    entry(tt(B("Assistants RAG sur documents — RH et médical", "RAG assistants on documents — HR and medical")), tt(B("Projets personnels", "Personal projects"))),
    stackLine(tt(B(
      "RH : Python · SQLite · LLM en option (Groq)  |  Médical : Python · embeddings Gemini · LLM via Groq · Render · Vercel",
      "HR: Python · SQLite · optional LLM (Groq)  |  Medical: Python · Gemini embeddings · LLM via Groq · Render · Vercel"))),
    codeLine(["HRagentAssistant", "medicalAgent"], "medical-agent-taupe.vercel.app"),
    bullet(tt(B(
      "Assistant RH (prototype, données synthétiques) : citations vérifiées, abstention si les documents sont insuffisants.",
      "HR assistant (prototype, synthetic data): verified citations, abstains when the documents are insufficient."))),
    bullet(tt(B(
      "RAG médical : ingestion de PDF, recherche vectorielle, réponses limitées aux documents fournis, avec sources.",
      "Medical RAG: PDF ingestion, vector search, answers limited to the supplied documents, with sources."))),

    entry(tt(B("Système bancaire distribué — Architecture microservices", "Distributed banking system — Microservices architecture")), tt(B("Projet personnel", "Personal project"))),
    stackLine("Java 21 · Spring Boot · Spring Cloud · Kafka · Redis · PostgreSQL · Docker"),
    bullet(tt(B(
      "Microservices d’authentification, clients, comptes et transactions (une base par domaine) ; API Gateway, OAuth2/JWT.",
      "Authentication, customer, account and transaction microservices, one database per domain; API Gateway, OAuth2/JWT."))),
  ],

  edu: () => [
    entry(
      tt(B("Licence Professionnelle en Génie Logiciel (Bac+3) — Institut Supérieur d’Informatique (ISI), Dakar",
           "Professional Bachelor’s degree in Software Engineering (Bac+3) — Institut Supérieur d’Informatique (ISI), Dakar")),
      "2025 – 2026"),
    para(tt(B(
      "Diplôme obtenu · Mémoire sur Tontyn, plateforme web/mobile de gestion des tontines (mémoire et soutenance : 16/20).",
      "Degree awarded · Thesis on Tontyn, a web/mobile platform for managing tontines (thesis and defence: 16/20)."))),
    detail(tt(B("Enseignements", "Coursework")), tt(B(
      "Java avancé, C#, développement mobile, Oracle SQL/PL-SQL, technologies web avancées, DevOps.",
      "Advanced Java, C#, mobile development, Oracle SQL/PL-SQL, advanced web technologies, DevOps."))),
    entry(
      tt(B("Licence 1 et 2, Programmation-Développement — SUP’INFO Dakar", "Bachelor years 1–2, Programming and Development — SUP’INFO Dakar")),
      tt(B("2023 – 2025 · mention Bien", "2023 – 2025 · mention Bien"))),
  ],

  extra: [
    { label: B("Udemy", "Udemy"), text: B(
      "Java + Spring Boot, Spring MVC et Hibernate (32,5 h, avr. 2026) · Node.js (11,5 h, mai 2026)",
      "“Java + Spring Boot, Spring MVC et Hibernate” (32.5 h, Apr 2026) · “Node.js” (11.5 h, May 2026)") },
    { label: B("FORCE-N", "FORCE-N"), text: B(
      "Intelligence Artificielle pour tous (août 2024) · Traitement des données, niveau 1 (juillet 2024)",
      "“Intelligence Artificielle pour tous” (Aug 2024) · “Traitement des données, niveau 1” (Jul 2024)") },
  ],
};

// ===================== Variantes du 24 nov. 2026 =====================
// Toutes les phrases viennent du CV général, du CV maître (FinFlow) et des CV Quality Center / IT4Life (22 nov.).
const P = (fr, en) => B(fr, en);
const profDev = (endFr, endEn) => P(
  "Développeur full-stack et IA, titulaire d’une Licence Professionnelle en Génie Logiciel (ISI Dakar). Je conçois des applications de bout en bout (microservices Java/Spring Boot, React/Next.js, PostgreSQL) et j’intègre l’IA dans des produits réels : reconnaissance vocale et LLM en local (Vozel), assistants RAG sourcés. " + endFr,
  "Full-stack and AI developer (Professional Bachelor’s degree in Software Engineering, ISI Dakar). I design applications end to end (Java/Spring Boot microservices, React/Next.js, PostgreSQL) and bring AI into real products: local speech recognition and LLMs (Vozel), RAG assistants with cited sources. " + endEn);

// FinFlow (CV maître) : remplace le système bancaire distribué pour les offres PHP/Laravel
const finflow = () => [
  entry(tt(B("FinFlow — Gestion de microfinance", "FinFlow — Microfinance management")), tt(B("Projet académique (L3)", "Academic project"))),
  stackLine("Laravel 12 · PHP 8.2 · MySQL · Bootstrap · Chart.js"),
  codeLine(["FinFlow"], null),
  bullet(tt(B(
    "Cycle de vie du prêt avec workflow d’approbation multi-étapes et trois rôles ; échéanciers et portefeuille à risque (PAR).",
    "Loan lifecycle with a multi-step approval workflow and three roles; repayment schedules and portfolio at risk (PAR)."))),
];
const projNoBank = () => GENERAL.proj().slice(0, 10); // Tontyn (5) + RAG (5), sans le système bancaire

// ---------- Support IT / informaticien (repris du CV Quality Center du 22 nov.) ----------
const SUPPORT = {
  ...GENERAL,
  docTitle: B("CV — Exhorte BABOKA MBOUMBA — Technicien support IT & informaticien", "CV"),
  keywords: "technicien support, informaticien, support IT, diagnostic, déploiement, automatisation, Dakar",
  titleLine: B("Technicien support IT & informaticien — support, développement et automatisation", "IT support"),
  profile: B("Informaticien, titulaire d’une Licence Professionnelle en Génie Logiciel (ISI Dakar), avec une expérience de conseiller clientèle en centre d’appels (Majorel, environnement Amazon). Je développe et déploie des applications, je diagnostique et corrige des incidents en conditions réelles et j’automatise les tâches répétitives. Je recherche un poste de support IT ou d’informaticien à Dakar ; disponible immédiatement.", ""),
  skills: [
    [B("Support & exploitation", ""), B("Diagnostic et résolution d’incidents, débogage, déploiement d’applications, Windows, Linux, Git/GitHub", "")],
    [B("Relation client", ""), B("AC3 et outils CRM de support, plusieurs interfaces en parallèle, Word et Excel, procédures qualité", "")],
    [B("Automatisation & IA", ""), B("Tâches planifiées, scripts Python, API LLM (Gemini, DeepSeek, OpenAI), reconnaissance vocale, RAG", "")],
    [B("Développement", ""), B("Java, Spring Boot, Python, TypeScript, React, Next.js, C#/.NET, PHP/Laravel, API REST, OAuth2, JWT, 2FA", "")],
    [B("Données", ""), B("SQL, PostgreSQL, MySQL, Oracle SQL/PL-SQL (cursus), SQLite, Redis", "")],
    [B("DevOps", ""), B("Docker, Docker Compose, CI/CD, Render, Vercel, Supabase", "")],
  ],
  exp: () => [
    entry("Fondateur & développeur principal — ExponentValue", "2026 – aujourd’hui"),
    tagline(),
    bullet("Application desktop Windows : Tauri 2 (Rust), React/TypeScript, SQLite embarqué, suite de tests automatisés."),
    bullet("Reconnaissance vocale en local (Parakeet-TDT) et option cloud multi-fournisseurs (Groq, OpenAI, Deepgram)."),
    bullet("Débogage en conditions réelles : deux bugs bloquants (hook clavier Windows), chiffres erronés d’un LLM local corrigés."),
    entry("Développeur backend mobile — Mission freelance, Incogia Group", "févr. 2026 – avr. 2026"),
    bullet("Backend d’une application Android d’e-commerce et d’affiliation publiée sur Google Play (50+ utilisateurs actifs)."),
    bullet("Développement, déploiement, débogage, gestion des builds Gradle et intégration continue (CI/CD)."),
    entry("Conseiller clientèle / SAV — Majorel, Dakar (environnement Amazon)", "oct. 2024 – janv. 2025"),
    bullet("Formation complète en service après-vente et relation client (certificat de formation initiale du 30/09/2024)."),
    bullet("Prise en charge des demandes et réclamations ; utilisation d’AC3 et de plusieurs outils en parallèle pendant les appels."),
    bullet("Application des procédures de service ; respect des objectifs de qualité, de productivité et de satisfaction client."),
  ],
  proj: () => [
    entry("Tontyn — Plateforme web/mobile sécurisée de gestion des tontines", "Projet de fin d’études · 2026"),
    stackLine("Java 17 · Spring Boot 3 · React 18 · Flutter · PostgreSQL · Docker · JWT/OTP"),
    codeLine(["TontyneApp"], "tontyn-frontend.vercel.app"),
    bullet("Authentification email + OTP (2FA), JWT et BCrypt, droits par rôle ; assistant IA (Gemini)."),
    bullet("Tâche planifiée quotidienne de relance des cotisations en retard ; image Docker de l’API ; déploiement Render et Vercel."),
    entry("Assistants RAG sur documents — RH et médical", "Projets personnels"),
    stackLine("RH : Python · SQLite · LLM en option (Groq)  |  Médical : Python · embeddings Gemini · LLM via Groq · Render · Vercel"),
    codeLine(["HRagentAssistant", "medicalAgent"], "medical-agent-taupe.vercel.app"),
    bullet("Réponses tirées uniquement des documents fournis, avec sources ; l’assistant RH s’abstient si les documents manquent."),
  ],
  edu: () => {
    const e = GENERAL.edu();
    e[2] = detail("Enseignements", "Java avancé, C#, développement mobile, Oracle SQL/PL-SQL, technologies web avancées, DevOps (17,3/20).");
    return e;
  },
};

const D = "CV_Exhorte_BABOKA_MBOUMBA_";
const CVS = [
  { ...GENERAL, id: "emploi", lang: "fr", file: D + "Dev-FullStack-IA_Premier-poste.docx",
    docTitle: B("CV — Exhorte BABOKA MBOUMBA — Développeur Full-Stack & IA (premier poste)", ""),
    profile: profDev("Je recherche un poste de développeur junior à Dakar ; disponible immédiatement.", "") },
  { ...GENERAL, id: "stage", lang: "fr", file: D + "Dev-FullStack-IA_Stage-pre-embauche.docx",
    docTitle: B("CV — Exhorte BABOKA MBOUMBA — Développeur Full-Stack & IA (stage de pré-embauche)", ""),
    profile: profDev("Je recherche un stage de pré-embauche en développement à Dakar ; disponible immédiatement.", "") },
  { ...GENERAL, id: "remote", lang: "en", file: D + "FullStack-AI_Remote_EN.docx",
    profile: profDev("", "I am looking for a junior developer role or a supervised internship, in Dakar or remote. Available immediately.") },
  { ...GENERAL, id: "alten", lang: "fr", file: D + "ALTEN_Full-Stack-oriente-IA.docx",
    docTitle: B("CV — Exhorte BABOKA MBOUMBA — Développeur Full Stack orienté IA (ALTEN Sénégal)", ""),
    keywords: "développeur full stack, PHP, Laravel, React, JavaScript, API REST, IA, LLM, RAG, ALTEN, Dakar",
    titleLine: B("Développeur Full Stack orienté IA — PHP/Laravel, React, API d’IA et RAG", ""),
    profile: B("Développeur full-stack et IA, titulaire d’une Licence Professionnelle en Génie Logiciel (ISI Dakar). Je conçois des applications web de bout en bout (Laravel/PHP, Spring Boot, React/Next.js, SQL) et j’y intègre des API de modèles IA : assistants RAG sur documents internes, avec sources. Je candidate au poste de Développeur Full Stack orienté IA d’ALTEN Sénégal ; disponible immédiatement.", ""),
    skills: [
      [B("IA & LLM", ""), B("API LLM (Gemini, DeepSeek, OpenAI), RAG sur documents, prompt engineering, LLM local (ONNX Runtime)", "")],
      [B("Backend", ""), B("PHP 8, Laravel, Spring Boot, Node.js, .NET, API REST, OAuth2, JWT, 2FA, intégration de services tiers", "")],
      [B("Frontend", ""), B("JavaScript, TypeScript, React, Next.js, HTML/CSS, Tailwind CSS, Bootstrap, Flutter", "")],
      [B("Données", ""), B("SQL, PostgreSQL, MySQL, Oracle SQL/PL-SQL (cursus), SQLite, Redis, Prisma", "")],
      [B("Langages", ""), B("PHP, JavaScript, TypeScript, Java, Python, C#, SQL", "")],
      [B("DevOps & outils", ""), B("Git/GitHub, Docker, Docker Compose, CI/CD, Linux, Render, Vercel, Supabase", "")],
    ],
    proj: () => [...projNoBank(), ...finflow()] },
  { ...SUPPORT, id: "support", lang: "fr", file: D + "Support-IT_Informaticien.docx" },
  { ...SUPPORT, id: "alten-fai", lang: "fr", file: D + "ALTEN_Consultant-Support-FAI.docx",
    docTitle: B("CV — Exhorte BABOKA MBOUMBA — Consultant Support FAI (ALTEN Sénégal)", ""),
    titleLine: B("Consultant support technique — diagnostic d’incidents, relation client et outils", ""),
    profile: B("Informaticien, titulaire d’une Licence Professionnelle en Génie Logiciel (ISI Dakar), avec une expérience de conseiller clientèle en centre d’appels (Majorel, environnement Amazon). Je diagnostique et corrige des incidents en conditions réelles, je suis les procédures et je documente. Je candidate au stage de Consultant Support FAI d’ALTEN Sénégal ; disponible immédiatement.", "") },
];
(async () => {
  fs.mkdirSync(OUTDIR, { recursive: true });
  for (const c of CVS) {
    if (ONLY && c.id !== ONLY) continue;
    let buf = await Packer.toBuffer(buildDoc(c));
    buf = await uniqueDocPrIds(buf);
    fs.writeFileSync(path.join(OUTDIR, c.file), buf);
    console.log("OK", c.file);
  }
})();
