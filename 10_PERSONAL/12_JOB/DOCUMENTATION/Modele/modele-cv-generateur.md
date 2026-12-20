---
type: doc
title: "Générateur du modèle général de CV — style, icônes, contrôle de mise en page"
kind: "modèle de CV (code)"
project: "[[10_PERSONAL/12_JOB/PROJECT|JOB]]"
created: 2026-10-20
updated: 2026-10-27
source: "Projet claude.ai « job applyer » — claude/modele-cv-generateur.md (copie du 2026-10-27)"
origin: ai
agent: claude
verified: false
---

# Générateur du modèle général de CV — couche de style, icônes et contrôle de mise en page

> Écrit et testé le 2026-10-20. Il reproduit la mise en page décrite dans `claude/modele-cv-style.md` (CV Wizall Money retouché par l'utilisateur). Un CV Wizall reconstruit avec ce code, contrôlé comme décrit plus bas, tient sur une page avec 7 pt de réserve (le modèle de l'utilisateur, dans Word : 8 pt) et ses titres de section tombent à 2 ou 3 pt de ceux du modèle. Le contenu (puces, profils, projets) n'est pas dans ce document : voir `claude/cv-maitre-fr.md` et `claude/cv-par-cible.md`.
>
> Test d'intégration du même jour : les blocs de code de ce document ont été extraits et exécutés tels quels (`write_icons.js`, puis `build_model.js` avec le squelette de la section 5, en `WORDLIKE=0` et `WORDLIKE=1`). Le .docx obtenu passe `validate.py`, tient sur une page dans la variante de contrôle, porte six identifiants d'image distincts et affiche les titres, les six icônes noires, les traits gris et les puces bleu marine du modèle.

## Environnement

- Node avec le paquet `docx` 9.6.x (`NODE_PATH=/home/claude/.npm-global/lib/node_modules`), LibreOffice (`soffice`) et la police Carlito (équivalent métrique de Calibri) pour le contrôle, `pdftotext -bbox` pour mesurer, `validate.py` de la compétence docx pour valider le .docx.
- Les six icônes sont dans `ICONS64` (section 1). Ce sont celles du modèle (icônes Word noires pour l'épingle, le téléphone, l'enveloppe, LinkedIn et le globe ; logo GitHub du fichier `github-icon.png` du dossier Drive « resource »), réduites à 64 × 64 px, RGBA, glyphe noir sur fond transparent. Le dossier Drive « resource » reste la source d'origine (voir `claude/modele-cv-style.md`) ; le télécharger demande l'accord de l'utilisateur à chaque session.
- Deux fichiers dans un même dossier de travail : `write_icons.js` (section 1, à exécuter une fois : `node write_icons.js`) et `build_model.js`, obtenu en collant les blocs des sections 2 à 5 l'un après l'autre, dans l'ordre. La bibliothèque de contenu (puces, blocs `expEV`, `projTontyn`, `eduISI`… : voir `claude/cv-maitre-fr.md` et `claude/cv-par-cible.md`) s'insère avant le squelette de la section 5. Commande : `NODE_PATH=<dossier global des modules npm> WORDLIKE=1 node build_model.js <dossier_sortie>`.

## 1. Fichier `write_icons.js`

```js
// write_icons.js : écrit icons/<nom>.png à côté de build_model.js
const fs = require("fs");
const path = require("path");
const ICONS64 = {
  pin: "iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFS0lEQVR42t2by4tcVRCHv9vdYyKJGoMS8DFiCCoKvkCi6MIwoiFOwIWKC3XlHyAIxo2CbsSFoAtBBF2EKHGRxOAjQUNEDImCisqgWQgaEkNUonkMJk6m73XRVUzNoTN96s59dR840D19b52qOr96njNtyh8dIAGyit5zjaREusq8CrAEuAG4GVgJXANcKb/9BvwFHAamgF+Bfxeg1ejRCr6vB14EDhghBs0f5Z2JAbQbN9rm873AHiANhEuBLjBrZldm+Ow5YC8wKSYRrtFI4W8FdvYRpOtAQBeYCf72mdBunBISA83HgBNGiH676pmpIERpnAaeNOaQNEF4ZeIZYVZ3PCt4WprPV+DIo4RXKL5udj0tQfgQERmwWdbv1KUEFf5ZYWi2ZOGtEhQNm+ryCWrzG43gVQgfRpIMeKTqENmSOS6JS2ZgWeVUczsJXGf4qmz336hR+CxY+92qHGLLxPrpGqB/PlOYAe4s2x8kJua/t8jd74ojs7PL4sLjtrLNQAlfDRwPHJFH8FhYe1CQCgpu9DrETg4U3C3VXOrUtn3+e+BD4Kh8HwfuA+4QCHtoJ6LYMak/fi7LFyjRD3LsftdUeQ8Js+EYAzYAXznQEtLfWZYzVIKXAb87GVQnuQNYEZhUR6bd7WWmmPKu8YeYaOFKsN7/VLBojD3/AFweYXb620XA1w4lKC/TYkaFRwMlNmG8bupgbKOBeexa98haMaE2Ncqa9Cig5TSBVbJLWQTEUnnmAPCxrHUuYq2uvLcP2B/ZF1RH2DJttlaRCtCx0gg3aCjTuyKf75dz7A5oDVI4wCWL6d8NQsASB0P6zLEcTqkl7//iWC9xPOtWgBI9ngM5/xXglT0KOO1RhFcBJ4MdimFoXD6nToET4KpI5WVGllNlIEDHP5JyesxmfY6evnr1CQef6gj/zmMKsYq6lt4BRkwYTE335nZHaNJnbgLOONbKxETXlNUg0R2dylHY7AMuDPqICwnfAT5xFEfKy09ldotVo9udaao+9zZwQdBVasu0ZWwHeNVZGeoaH5XZHmv1aYJ6Ozd7TKrab1wvVWJsphnS3+RVgAcqbdH0WsnQvJrWEvcs8KVUlYckPb4CWAfcD1zsLIfV2c0CdwHfyrtpWT7gUrE1b8kaixpvQ0R5mDJZYOKFdaymOxIKP3ekxCGK+h2Q2gMVbxWn730heUrbEwLzOotPhWnXYmZ31AFqP6Cd03urwmzdUNnZwJEczqqss4GDwNLFeHbvOymwNacZFDk0ZX5fnGslByNqo7dJ4dGtCQW67gnTDa7sjFDtbivlHYfHRou3qhbems7aGhGgKLilzOwvJi/YRfVnhLrW7rLa4DFDO7gPV6wAeybxYB3wD+P5cuA75t/eqGL390uLrta7Qqr5x3OmxnntPqN3Iau23Q+RMAZ8U4EpKO29JhLVPtT7rqOYq3GDbH9W1mrE7odK2FGiKSjNd+r0/AspIJE+3nQJKLD3gdYw/3JmY4bC8ZUSfIHSeqFp0O+HglX0rr8XVSnahucK5t9OpakoeLTAvEBpTDZ5921IVAa3FWAK+u4WQzuh4UNNYbUcVOR1iHqw8qfQgiH4h4kwLD5FvnvE1nyeGDbhCeC6nfznCJuD/gPDpgToXaw6jP9azUF6FzKSYRQ+jAobTAs8jYD+WeCBYfD6HiW8FmEK+tvLoyK89QdL6R1enE8JtsuzfFjtflBUWE3vemx401Q/H6F3939kdj/GH6gyzjB3n3DkhA/7iE/Ljs8w9/+Bz4268CES3jQmsIW588GRHzauvyQef1kTmxx1JU6Vjv8BhxgeLgA7zmAAAAAASUVORK5CYII=",
  phone: "iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAED0lEQVR42u2bTYgUZxCGn+5RV83BXU/+JBpIQAmCigj+xJgFsyAkC5JTUNxDwLNeVAQ9iR4UPIsGcjBnJfEi3kxUhKCoCYGQk5Cw8Wd1F3Xd3ZluD1OFZTPd0z379329XfAxOzPdM13v91bVW9WzUFlllc1lCyZ5bgCE8jySNScsnAZAvWFAaHb6c+Br+fsn4GHi/dLu/FrgKhCb9QLY2oYhXltNHr8BnorTETABjMnz+8AHcmxQRud3AePi7ESCAfr8UOKc0tB+HfC/OFlPOB8DDVmPgY8SFcL7UhkC11N23i4F5mJZWKAO9GfsvF2RsGDCJMSa77sfADdzAmCP+dX3MLCxP252OC4Awn6fWaAXvaeg85oQI+BfoMdlJoQ5VOJyo/WLqsUVwBEBJfANALUueYw7+OwYOAh8JqwIfQTgaYd9QyAs6AJO+JwDvpDdK5oHbGkcAz51sU/IuhiN+fvA80l+zzxZ3g5MrhbQAa3K4Q0BIPCtSdJd298BAJHpD3p91QO6W93AoHEqrxaIgUu+S2K98JMFWKDzwefAJ2WQxAGwTEpiIwcLFKTjZesKj+ZggZbKQWCpj4kvaybQJWUxzmCBvv5PhwLKeRb0CgPqKcJI438UWF+28Zg6crZNKOjrt4FFwp5SjMfUkUXA3Zwg/GA0RVAWEAA2Aq9M758FwpGEsPLe1JEB3g1KozZJ8fuygnCK7GmxlcT9ZQIhMDnhlzYgaJi8AXbL+fPLAgLAQuBODhBiYATo64AJgavVRC9oJfBXm8qgIIyacMhzH7GWUo2c0wdraU6C84AwLkk0C4RkE7VKgKYAeDOeFLdLF5gllyNTNY61ADJI7HofzVtzr4Fh4LJRmU4lVb2QncBQDhD0vfPAghaf9yHwY8r5I6JIe1JAm3UQekUotQNBQ+UmsEEo303zNvt/ieOUOTbR/g18l2BR6AoIX+YIB/veGPAn8KiFmswCLwauAVtcyg81Ew7PcswRGinaIe/sUUvwBeDjFlVqVpmwjeYPJ9r9viDKOXHK6jti4AnNO1JdLoCgTFgv8doOhMmsZFj8DuxwYTCjTFghM4JO7jEUBUJBfknzFr8zTFgC/GxAiKYRCP312pm0/mMmEdG7w8Mig8+aTN2YRpnu3K15OyXeJ4JmukJCk+lXrs0mrWrbDNwzIDSmyHkF9JaoTCfH8zXTTp/j/R9dNqZg50eATS4kwLytbp+UrngSjKibx72uO98qJBYDh41wUmfqiS6ylYBS54eAb12L+6JsWA2cNvOF5C6Pp4TKbzQn1t45T0pb2wMcAK4kWGHXG0mkA6bW1/J+masWttAIPSKp10jLXBdQ/gAemGNL9U8bQYHWtnALHHgIRpio6XbEVllllVVWWWUF7C1UN8KY4I+ILgAAAABJRU5ErkJggg==",
  envelope: "iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAD5UlEQVR42u2aXYhNURTHf2fu+ByDUkwpTTGJB0keiKZIPh6EeJGPUl40pTyRxBMpbz6SF0mJJDx4EA/E5IXSJKNRI0JKipEY5p5zvKytNXv2Pdfce86ZO3f2qt2de+acvdf/t9f+WPtc8ObNmzdv3rx58zY2LUi43lBnWiMg9l1eJgICoTQLaAN+yrVglPf8ZKAX+KQ0JoZ9K9ApN9ZDeQrMFW0NSR2q/9kMXJcK/gBFIBwlpSg+x8BtYFq5ua0AtCgI5qYm4KJUVFQTSS2XSHyNgSvSkbauFtE8CMADoF2+N6qbxwGnpcKwxiFE4mMMnAcmKPGN8ne7aC3YE+F7oA9Y7YAAcLzGIWjxp5QuLX4V8E20/tNubnwlD/cBW6ywMSAOORqrhRIqf45a4934vlm0xaJ1CIDXqmd/AbssCCZkOtQYC2tEfCTlQImO2yGaTOe9LgUgBgbUZ0cJCLtVheEIize+7lXzmRa/T60IRlsiAB1OIXDYCikDYSvwdQQhmDa/A9st8YEasqFDV1kAsQqrGDhp7RUMhPWyu4rVsMijmLY+Axst8cZOOHQMC4D98DnVgIawAniXIwTTxgeZ1W3xDcAZh/8VAbA3FpettdVAWAT0WOMsi2LqfgMsdYgfD1xK2LhVBMAmfwuY6oDQBnRlCMHU+RJY4BDfDNwoE4lVAdBO3AdmKicMhNnAkwwgDKikptXR7gzg7n+0WzUATbczwZl7KeYPpr2HJaDPAR795xyUCgBN+Tmw0OFUM3AzBQjGlzvAdEc784Fnw4i41ABo2j3AEseYnKQmpOHmD3rivSpZqT3nLAa6h7n6pApAN/wRWOlIosZXkEnqPOMCMNGR1CyvcOlNHYC+/wuwzhEJgcokozIQ7Iyu0dHza2QDVI2vqQLQvfAD2JawLU3KJPX1Y9bO04DYpDK6YhVzSuoA9HO/gT0JmWToEKAnylIZ3U6gPyUfMwEQW4nH/hJJlJ1JhurcMSmjK6boX2YA7HF+pEQStRZ4oZ7pdiQ1xq+Dqr5q9xS5ALAh2MdTBXXgukxm9ClW2AfWMVxEOsdwuQFwLWcFtUwWSpxM61n/bAZnkLkCsCFck22yFjxBigYyTbLOLA5gcwdgL5NdcpLU7IiAKXJw+SzDs4UhABpzej9XkJ5cJClrL/AYeKsSmnZgnnqfV8jDsbwAmHEdScTNVe/qtJmeyu3VfJ4AUMIi63194FgB6hIAjvd0I2r19isQD8AD8AA8gIpXgUiVerXI+hwEoKmWlqeMI75JAzCbkQ1yABkzun8Wl2RGW7/6PrYtsMIjGCO64zqf67x58+bNmzdv3ryVtb+6bCFbSATxngAAAABJRU5ErkJggg==",
  github: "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",
  linkedin: "iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAD1UlEQVR42u2az4tOURjHP/e87zSYaUZhQWYQpWQWmMVsSSiLmZRkJFnIRikWLJSUhayUP0EWFoRIEkphpSzIKJqakpIfDfMD7/ve12Ke0xzX/XHufcW9d85Tp/N2fzz3nO95fnzP8x5w4sTJXBYvw/NKWlOaL33ppRJzT5XdAjxZ5W5gENgI/ACeAjfFCpT0pRO9ukPAiGH6uj0C+opuCUmT32b4egOoAXX53QTGgJ6ygaDdowt4JROthVjAT+mvGAGyVEFv0Fh5PwQAX+59A1YWzQqUhQX0GBP1Ip7zgE5gUcb0mksAtHw3JhknvrgDZeEFGpz14vtRLlCX6y+BBUWzAFsQLhoBr2G4hJkJ9lsQpkJmAiWZ4E7I6ut2vmwrHxYMFXAMeA5MA1+BJ0KQCpv/01JhgHZgobjAZ3EBr6iBz8vgDo0QvtD4B+OMy0SZd6Q2AJjszgv0zcCHGxEDsWWIfmBDFQV6mFSzbM/zHLTM3WUbsFbaUmAe8AH4KP0o8ClgLX6rAGjTHgL2ye+oFNcUXSeBt8bgtY6twOEYHXo7fRm4bry3BNgNHAQ2xHx/FHgMXJX3/4prtkl/Oib9BdtAgAtUpT9i+f4ZY1GGgXchpMtsDcPtdLsFrLblJFULIKbkYzUDlKgVrEXcn07QoS1jUiZxAThq3NNmXUmIHQrYKdayHXiRVKhRlr5YtWxeizrGgeMy+YbhRirBXbV+JUAvA24DK5LmqXIU8AD2iBv4LdQWqgJCr7ivHwdeXgDQA9wMdFisuE0twwf2AuvEmlSeAQgjNLoIEwx8viWgvqTL4bi5VnMGgAqk1UpC0LWh71sMt/iDsucNAHPyDeAucA94L9fXALuATcZzSSW9ASnVvUm7Z9Hp6gS/Fz/Dms7F/RE84JCFDlPPmKxclJwK0N6ktiOKF6icrbzmDAeABwJgJSTVngWuWVBefa83ivmqnAVABdwAHhp+GwyEOj2es6DzGoDleU+D5kQuJfiqZn0jQpVt/Loz7wA0ZSwTEqyaFpOaBF4HVjpK2ovgAggAU5ZZwhfqnCag59oCNAATgWtY+HjLxCMvMm1hAea404BVCACaKSdTOgv4b9zbAeAAcAA4ABwADgAHgAPAAeAAmGNiUxXWh6HqxB9QUMRXceJ06PfrKcdvlsvCpG48lxmADmYLklkLD/MtdSxOCUB3gl59vStKQdIfjj4zhxL6iP8zQldp7gNfmK3T6X4VM7X8KB362XHRkbTN1Xr7man5R+nV10eBZ5T4SH9mSXtGyMYnWzkj1CTdqY6sZ4+cOHHixIkTJ074BcoHTpjJztTyAAAAAElFTkSuQmCC",
  globe: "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",
};
const DIR = path.join(__dirname, "icons");
fs.mkdirSync(DIR, { recursive: true });
for (const [name, b64] of Object.entries(ICONS64)) fs.writeFileSync(path.join(DIR, `${name}.png`), Buffer.from(b64, "base64"));
```

## 2. `build_model.js`, partie 1 : couche de style (constantes et helpers)

Chaque helper (`entry`, `sub`, `bullet`, `labeled`, `para`, `detail`, `link`, `sep`, `sep1`) renvoie un paragraphe ou un lien déjà formaté selon le modèle. La bibliothèque de contenu vient juste après ce bloc.

```js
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
```

## 3. `build_model.js`, partie 2 : formations complémentaires et ligne Langues

```js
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
```

## 4. `build_model.js`, partie 3 : rubriques, en-tête à icônes, assemblage du document

```js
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
```

## 5. `build_model.js`, partie 4 : identifiants d'images uniques, squelette d'un CV, écriture du fichier

docx-js donne `id="1"` à toutes les images ; Word s'en accommode mais le contrôle strict est plus propre avec des identifiants uniques. Le squelette `cv` montre les champs attendus (à remplacer par les CV réels) ; `exp`, `proj` et `edu` renvoient des listes de paragraphes construits avec les helpers de la partie 1.

```js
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

const cv = {
  id: "xx", file: "CV_Exhorte_BABOKA_MBOUMBA_<Cible>.docx", lang: "fr",   // "en" pour les offres en anglais (le signaler à l'utilisateur)
  docTitle: "CV — Exhorte BABOKA MBOUMBA — <titre>", keywords: "<mots-clés de l'offre>",
  titleLine: "<Intitulé> — <spécialités>",
  profile: "<4 lignes ; dernière phrase : « Je recherche un stage de développeur chez <Entreprise>, à Dakar. »>",
  skills: [["Frontend & mobile", "…"], ["Backend", "…"], ["Langages", "…"], ["Données", "…"], ["DevOps & outils", "…"], ["IA & LLM", "…"]],
  order: ["profile", "skills", "exp", "proj", "edu", "extra", "lang"],
  exp: () => [entry("<Rôle> — <Organisation>", "févr. 2026 – avr. 2026"), bullet("…"), bullet("…")],
  proj: () => [entry("<Projet> — <sous-titre>", "Projet de fin d’études · 2026"), sub("<pile · séparée · par · des · points>", { italic: true }), bullet("…")],
  edu: () => [entry("<Diplôme> — <École>", "2025 – 2026"), para("Diplôme obtenu · …"), detail("Enseignements", "…")],
  extra: [{ label: "Udemy", text: "…" }, { label: "FORCE-N", text: "…" }],
};
const CVS = [cv];

(async () => {
  fs.mkdirSync(OUTDIR, { recursive: true });
  for (const c of CVS) {
    if (ONLY && c.id !== ONLY) continue;
    let buf = await Packer.toBuffer(buildDoc(c));
    buf = await uniqueDocPrIds(buf);
    const out = path.join(OUTDIR, c.file);
    fs.writeFileSync(out, buf);
    console.log("OK", out, buf.length, "octets");
  }
})();
```

## 6. Contrôle de mise en page (indispensable)

LibreOffice arrondit la hauteur de ligne simple au point supérieur (12 pt au lieu de 11,6 pt pour Calibri 9,5 pt) : avec l'interligne 1,15 du modèle, il compte 13,8 pt par ligne de corps alors que Word en compte 13,3. Un CV qui tient sur une page dans Word peut donc déborder sur deux pages dans LibreOffice, et l'inverse n'arrive pas. Pour ne pas rogner du contenu à tort :

1. Générer le fichier à livrer avec `WORDLIKE=0` (interligne 1,15, comme le modèle).
2. Générer en plus une variante de contrôle avec `WORDLIKE=1` (interlignes « exacts » aux hauteurs de Word : corps 13,34 pt, titre 12,3 pt, coordonnées 11,7 pt, nom 28,1 pt, titre 16,85 pt). Cette variante n'est jamais livrée.
3. Convertir la variante en PDF (`soffice --headless --convert-to pdf`) et mesurer avec le script ci-dessous : une seule page et une réserve (`slack`) d'au moins 6 à 7 pt ; en dessous, supprimer une puce ou raccourcir une ligne (le modèle de l'utilisateur est à 8 pt, donc au plus juste).
4. Valider le .docx livré (`validate.py`), puis vérifier : texte sélectionnable dans le PDF, aucun terme exclu, liens `tel:` / `mailto:` / `https:`, orthographe des titres de section (« INTÉRÊT » complet).
5. Convertir aussi le fichier livré (`WORDLIKE=0`) en PDF pour le coup d'œil visuel : il peut faire 2 pages dans LibreOffice sans que ce soit un défaut.

```python
import re, sys, subprocess
pdf = sys.argv[1]
out = subprocess.run(['pdftotext', '-bbox', pdf, '-'], capture_output=True, text=True).stdout
words = re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', out)
words = [(float(a), float(b), float(c), float(d), t) for a, b, c, d, t in words]
rows = {}
for w in words:
    rows.setdefault(round(w[1], 1), []).append(w)
prev = None
res = []
for k, ws in rows.items():
    txt = ' '.join(t for *_, t in ws)
    res.append((k, ws[0][3] - ws[0][1], txt))
for k, h, txt in res:
    gap = '%.2f' % (k - prev) if prev is not None else '-'
    print('%.2f h=%.2f gap=%s %s' % (k, h, gap, txt[:62]))
    prev = k
ymax = max(w[3] for w in words)
print('LAST yMax=%.2f slack=%.2f' % (ymax, 841.92 - 32 - ymax))
```

Repères du modèle (PDF exporté par Word) : titres de section à y = 117,0 / 195,5 / 301,2 / 406,9 / 619,5 / 726,2 / 778,6 pt, dernière ligne à y = 801,9 pt (marge basse à 809,9 pt). La variante de contrôle donne 114,0 / 193,2 / 299,1 / 405,0 / 617,7 / 723,6 / 776,1 pt et 802,9 pt.

## Écarts connus avec le modèle (voulus)

- Trait sous les titres : bordure basse de paragraphe (1,5 pt, D1D1D1) au lieu du connecteur flottant du modèle ; elle tombe environ 2 pt plus bas que le trait d'origine (celui-ci frôle les majuscules, à 0,5 pt sous la ligne de base). Pour une copie au pixel près, il faudrait injecter dans le XML des connecteurs `prstGeom="line"` (largeur 6 551 881 EMU, épaisseur 19 050 EMU, couleur D1D1D1, décalage vertical d'environ 11 pt sous le haut du paragraphe) ; non fait : moins robuste hors de Word.
- Icônes : en ligne dans le texte (ImageRun) au lieu d'images flottantes placées à la main ; tailles identiques à celles du modèle ; une espace en corps 8 pt (≈ 1,8 pt) entre l'icône et son texte, quatre espaces ordinaires entre deux éléments, aucun séparateur « · ».
- Dates : tabulation droite à 10 318 twips au lieu de suites d'espaces.
- Titres : espace avant de 12 pt au lieu d'un paragraphe vide.
