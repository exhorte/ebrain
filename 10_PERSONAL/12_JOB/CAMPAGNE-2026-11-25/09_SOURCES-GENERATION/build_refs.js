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
        ? [run("français (langue maternelle), "), run("anglais", { bold: true }), run(" (intermédiaire)")]
        : [run("French (native), "), run("English", { bold: true }), run(" (intermediate)")]),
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
// ===================== Lettres (24 nov. 2026) =====================
const pL = (text, o = {}) => new Paragraph({ spacing: { before: 0, after: o.after ?? 120, line: 264 }, alignment: o.align || AlignmentType.JUSTIFIED, children: (Array.isArray(text) ? text : [run(text, o.run || {})]) });
function letterDoc(l) {
  L = "fr";
  const cv = { titleLine: { fr: l.title } };
  const ch = [...header(cv), new Paragraph({ spacing: { before: 0, after: 200 }, children: [run("")] })];
  ch.push(pL(l.date || "Dakar, le 25 novembre 2026", { align: AlignmentType.RIGHT, after: 160 }));
  l.to.forEach((t, i) => ch.push(pL(t, { align: AlignmentType.LEFT, after: i === l.to.length - 1 ? 200 : 0 })));
  ch.push(pL([run("Objet" + colon(), { bold: true }), run(typo(l.objet), { bold: true })], { align: AlignmentType.LEFT, after: 200 }));
  ch.push(pL("Madame, Monsieur,", { align: AlignmentType.LEFT }));
  l.body.forEach((b) => ch.push(pL(typo(b))));
  ch.push(pL(typo("Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées."), { after: 300 }));
  ch.push(pL([run("Exhorte BABOKA MBOUMBA", { bold: true })], { align: AlignmentType.LEFT }));
  return new Document({
    creator: "Exhorte BABOKA MBOUMBA", title: "Lettre de motivation — " + l.objet,
    styles: { default: { document: { run: { font: FONT, size: 21, language: { value: "fr-FR" } } } } },
    sections: [{ properties: { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: MARGIN_TB, bottom: 900, left: 1134, right: 1134 } } }, children: ch }],
  });
}
// ===================== Références professionnelles (27 nov. 2026) =====================
// Faits fournis par Exhorte le 27/11. Les coordonnées des référents ne sont PAS connues : champs [À COMPLÉTER].
const TODO = (t) => run(t, { bold: true, color: "C00000" });
const REFS = [
  { org: "Majorel — Dakar", fonction: "Téléconseiller, service après-vente (SAV), environnement Amazon", periode: "7 octobre 2024 – 15 janvier 2025",
    missions: "Assistance aux clients ; traitement des demandes, réclamations et problèmes liés aux commandes ; résolution des problèmes ; utilisation des outils de relation client, dont AC3." },
  { org: "INCOGIA GROUPE", fonction: "Développeur backend mobile (freelance)", periode: "6 février 2026 – 29 avril 2026",
    missions: "Conception de la base de données et des services backend d’une application mobile d’affiliation ; connexion au serveur et au frontend ; déploiement via Google Play Console." },
  { org: "ORALEC (électricité, climatisation, plomberie)", fonction: "Développeur web (freelance)", periode: "16 juin – 11 août", periodeTodo: " [année à confirmer]",
    missions: "Conception et réalisation du site web professionnel de l’entreprise : structuration et présentation des services, développement et intégration des sections du site." },
];
function refsDoc() {
  L = "fr";
  const ch = [...header({ titleLine: { fr: "Technicien informatique — support, déploiement d’outils numériques et données" } }), new Paragraph({ spacing: { before: 0, after: 160 }, children: [run("")] })];
  ch.push(pL([run("RÉFÉRENCES PROFESSIONNELLES", { bold: true, size: 26 })], { align: AlignmentType.LEFT, after: 80 }));
  ch.push(pL(typo("Candidature : Technicien informatique – AID 013244/11/1 (projet SAFE, COMI / Agrisenergy)"), { align: AlignmentType.LEFT, after: 240 }));
  REFS.forEach((r, i) => {
    ch.push(pL([run(`${i + 1}. ${r.org}`, { bold: true, size: 23 })], { align: AlignmentType.LEFT, after: 60 }));
    ch.push(pL([run("Poste occupé" + colon(), { bold: true }), run(typo(r.fonction))], { align: AlignmentType.LEFT, after: 0 }));
    ch.push(pL([run("Période" + colon(), { bold: true }), run(r.periode), ...(r.periodeTodo ? [TODO(r.periodeTodo)] : [])], { align: AlignmentType.LEFT, after: 0 }));
    ch.push(pL([run("Missions" + colon(), { bold: true }), run(typo(r.missions))], { after: 60 }));
    ch.push(pL([run("Référent" + colon(), { bold: true }), TODO("[Nom et prénom — À COMPLÉTER]"), run(", "), TODO("[fonction — À COMPLÉTER]")], { align: AlignmentType.LEFT, after: 0 }));
    ch.push(pL([run("Téléphone" + colon(), { bold: true }), TODO("[À COMPLÉTER]"), run("    "), run("Email" + colon(), { bold: true }), TODO("[À COMPLÉTER]")], { align: AlignmentType.LEFT, after: 240 }));
  });
  ch.push(pL([run(typo("Ces personnes ont accepté d’être contactées au sujet de ma candidature."), { italics: true })], { align: AlignmentType.LEFT }));
  return new Document({
    creator: "Exhorte BABOKA MBOUMBA", title: "Références professionnelles — Exhorte BABOKA MBOUMBA",
    styles: { default: { document: { run: { font: FONT, size: 21, language: { value: "fr-FR" } } } } },
    sections: [{ properties: { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: MARGIN_TB, bottom: 900, left: 1134, right: 1134 } } }, children: ch }],
  });
}
(async () => {
  const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
  let buf = await Packer.toBuffer(refsDoc()); buf = await uniqueDocPrIds(buf);
  fs.writeFileSync(path.join(OUT, "References_Exhorte_BABOKA_MBOUMBA_COMI_A-COMPLETER.docx"), buf); console.log("OK refs");
})();
