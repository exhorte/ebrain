---
type: doc
title: "Contenu du CV général (FR + EN) — code, procédure de génération et pièges"
kind: "modèle de CV (contenu et procédure)"
project: "[[10_PERSONAL/12_JOB/PROJECT|JOB]]"
created: 2026-10-27
updated: 2026-10-27
source: session du 2026-10-27 (génération du CV général pour le portfolio)
origin: ai
agent: claude-cowork
verified: false
---

# Contenu du CV général (FR + EN) — code, procédure et pièges

> Écrit le 27 oct. 2026, juste après la génération du CV général pour le portfolio ([[cv-general-portfolio]] pour le texte, les choix et les sources). Cette note garde de quoi régénérer ou modifier ce CV sans rien reconstruire : le bloc de contenu (JavaScript), la procédure d'assemblage avec le générateur ([[modele-cv-generateur]]), les scripts de contrôle et les pièges rencontrés. Le style (mise en page, couleurs, icônes) est décrit dans [[modele-cv-style]]. Le jour de la génération, le dossier de travail des sessions précédentes n'existait plus : c'est ce qu'évite cette note.

## 1. Quand s'en servir

- Ajouter la ligne Licence 4 dès que programme, établissement et dates sont connus (§8.1).
- Changer la dernière phrase du Profil selon la route : stage, stage de pré-embauche, premier poste (§8.2).
- Produire une variante sans numéro de téléphone (§8.3).
- Remplacer, retirer ou ajouter un projet (§8.4).
- Décliner le CV pour une entreprise sans toucher au CV général (§8.5).

Pour un CV d'une autre famille (par cible, par entreprise), le contenu part de [[cv-maitre-fr]] et [[cv-par-cible]] ; seuls le générateur et la procédure de contrôle de cette note servent alors.

## 2. Environnement

- Node avec le paquet `docx` 9.6.x, LibreOffice (`soffice`), Python 3 avec Pillow, la police Carlito (équivalent métrique de Calibri, dossier `/usr/share/fonts/truetype/crosextra/` sous Linux), les outils `pdftotext`, `pdfinfo`, `pdffonts` (poppler) et `qpdf`, et `validate.py` de la compétence docx pour valider le Word.
- La génération du 27 oct. a été faite dans l'espace de travail cloud de la session ; les quatre fichiers ont ensuite été copiés dans `DOCUMENTATION/CV/Dev/General/` (empreintes en fin de note).
- Les six icônes sont dans le générateur (bloc `ICONS64`) : le dossier Drive « resource » n'est pas nécessaire.

## 3. Procédure

1. Créer un dossier de travail vide et y copier cette note, [[modele-cv-generateur]] et le script `assemble.py` du §5.
2. Assembler : `python3 assemble.py modele-cv-generateur.md modele-cv-contenu-general.md .` écrit `write_icons.js` et `build_model.js` (parties 1 à 3 du générateur, identifiants d'images, bloc de contenu du §4, écriture du fichier). Modifier le contenu directement dans la note puis relancer l'assemblage, ou dans `build_model.js` pour un essai.
3. Écrire les icônes une fois : `node write_icons.js` (crée `icons/`).
4. Générer les deux jeux de fichiers, avec `NODE_PATH` réglé sur le dossier global des modules npm :

```bash
WORDLIKE=1 node build_model.js out_ctrl    # variante de contrôle (interlignes exacts de Word) : sert au PDF, jamais livrée en Word
WORDLIKE=0 node build_model.js out_final   # fichiers Word à livrer (interligne 1,15 comme le modèle)
```

5. Convertir la variante de contrôle en PDF (`soffice --headless --convert-to pdf`, ou le script `soffice.py` de la compétence docx), puis mesurer chaque PDF avec `measure2.py` (§5) : une seule page, et `slack` d'au moins 7 pt. En dessous, raccourcir une ligne ou retirer une puce, jamais réduire la taille du texte.
6. Valider les deux Word de `out_final` avec `validate.py`.
7. Livrer le Word de `out_final` et le PDF issu de `out_ctrl`. Raison : LibreOffice surestime l'interligne automatique 1,15 (13,8 pt par ligne de corps au lieu de 13,3 pt dans Word), donc le Word converti tel quel donne un en-tête plus aéré et peut déborder ; la variante de contrôle reproduit les hauteurs de Word. Vérifier que les retours à la ligne du PDF livré sont les mêmes que ceux du Word rendu (comparer le texte ligne à ligne).
8. Contrôles avant copie dans le dossier :

```bash
pdfinfo X.pdf | grep Pages                                   # 1
qpdf --qdf --object-streams=disable X.pdf - | grep -a -c "/URI ("   # 10 liens : tel, mailto, LinkedIn, GitHub, site, 3 dépôts, 2 démos
pdffonts X.pdf                                               # polices intégrées (emb = yes)
pdftotext -layout X.pdf - | grep -n -i -E "multi-agent|orchestration|human-in-the-loop|kubernetes|ai agents|tool calling|vercel ai sdk|ai software architect|fastapi|streamlit|qdrant|pinecone|langchain|langgraph|scraping|disponib|availab"   # aucune ligne attendue
```

9. Relire chaque ligne contre les sources ([[cv-general-portfolio]], tableau « Vérification des faits »), revérifier que les dépôts et démos cités sont publics et répondent, puis copier les fichiers dans le dossier du projet et comparer les empreintes SHA-256 entre l'espace de travail et l'ordinateur.

Essai du 27 oct. : à partir de ces deux notes seules (`assemble.py`, `node write_icons.js`, puis les deux commandes de l'étape 4 et la conversion de l'étape 5), les deux fichiers Word ont été reconstruits dans un dossier vide. Leur `document.xml` est identique à celui des fichiers livrés, aux identifiants de liens (tirés au hasard par la bibliothèque) et à l'horodatage près ; `validate.py` a réussi ; les PDF reconstruits ont le même texte, les mêmes retours à la ligne et la même réserve (20,4 pt) que les PDF livrés, avec des empreintes différentes (horodatage et identifiants internes du PDF).

## 4. Bloc de contenu

Le même objet `GENERAL` produit les deux langues : chaque phrase est écrite par `B(fr, en)`, et la liste `CVS` en tire un fichier français et un fichier anglais, ce qui empêche les deux versions de diverger. La couche de langue du générateur (`T`, `colon`, `typo`) place les espaces insécables avant `:`, `;`, `!`, `?` et `»` en français. Les en-têtes de section, l'en-tête à icônes et le style viennent du générateur ; ce bloc ne contient que le contenu et ses petits constructeurs (`codeLine`, `tagline`, `stackLine`).

```js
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

const CVS = [
  { ...GENERAL, id: "fr", lang: "fr", file: "CV_Exhorte_BABOKA_MBOUMBA_General_FR.docx" },
  { ...GENERAL, id: "en", lang: "en", file: "CV_Exhorte_BABOKA_MBOUMBA_General_EN.docx" },
];
```

## 5. Scripts

`assemble.py` (assemblage ; il lit uniquement les blocs `js` des deux notes) :

```python
#!/usr/bin/env python3
"""Assemble les fichiers du générateur de CV à partir de deux notes du dossier JOB.

Usage : python3 assemble.py <modele-cv-generateur.md> <modele-cv-contenu-general.md> <dossier_de_travail>

Écrit dans le dossier de travail :
  write_icons.js  (bloc 1 de la note du générateur : à exécuter une fois avec node)
  build_model.js  (blocs 2 à 4 du générateur + bloc de contenu + bloc d'écriture)
"""
import pathlib
import re
import sys

gen_md, content_md, work = sys.argv[1:4]
work = pathlib.Path(work)
work.mkdir(parents=True, exist_ok=True)


FENCE = "`" * 3  # clôture de bloc de code Markdown (écrite ainsi pour ne pas fermer le bloc de cette note)


def js_blocks(path):
    text = pathlib.Path(path).read_text(encoding="utf-8")
    return re.findall(FENCE + r"js\n(.*?)\n" + FENCE, text, flags=re.S)


gen = js_blocks(gen_md)  # cinq blocs : icônes, puis les parties 1 à 4 de build_model.js
assert len(gen) == 5, "la note du générateur doit contenir 5 blocs js, trouvé : %d" % len(gen)
icons, part1, part2, part3, part4 = gen

# Partie 4 du générateur = identifiants d'images uniques + CV d'exemple + écriture du fichier.
# On garde le premier et le dernier morceau ; le CV d'exemple est remplacé par le bloc de contenu.
ids, sep, rest = part4.partition("\nconst cv = {")
assert sep, "squelette « const cv = { » introuvable dans la partie 4"
write_part = rest[rest.index("(async () => {"):]

content = [b for b in js_blocks(content_md) if "const GENERAL" in b]
assert len(content) == 1, "le bloc de contenu (const GENERAL) doit être unique"

(work / "write_icons.js").write_text(icons + "\n", encoding="utf-8")
(work / "build_model.js").write_text("\n".join([part1, part2, part3, ids, content[0], write_part]) + "\n", encoding="utf-8")
print("OK :", work / "write_icons.js", "et", work / "build_model.js")
```

`measure2.py` (rapport par ligne : position verticale, écart avec la ligne précédente, bord droit atteint, et réserve en bas de page ; usage `python3 measure2.py fichier.pdf`) :

```python
import re, sys, subprocess
pdf = sys.argv[1]
npages = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout).group(1))
for pg in range(1, npages + 1):
    out = subprocess.run(['pdftotext', '-bbox', '-f', str(pg), '-l', str(pg), pdf, '-'], capture_output=True, text=True).stdout
    words = re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', out)
    words = [(float(a), float(b), float(c), float(d), t) for a, b, c, d, t in words]
    rows = {}
    for w in words:
        rows.setdefault(round(w[1], 1), []).append(w)
    prev = None
    print('--- page', pg)
    for k in sorted(rows):
        ws = sorted(rows[k])
        txt = ' '.join(t for *_, t in ws)
        gap = '%.2f' % (k - prev) if prev is not None else '-'
        print('%.2f gap=%s xmax=%.0f %s' % (k, gap, max(w[2] for w in ws), txt[:110]))
        prev = k
    ymax = max(w[3] for w in words)
    print('LAST yMax=%.2f slack=%.2f' % (ymax, 841.92 - 32 - ymax))
```

`est.py` (estimateur de retours à la ligne, avec les métriques de Carlito ; il sert à vérifier un texte avant de régénérer, et sous-estime d'environ 4 pt la largeur de la dernière ligne) :

```python
# Layout estimator: greedy word wrap with Carlito metrics at 9.5 pt
import sys, math
from PIL import ImageFont
D = '/usr/share/fonts/truetype/crosextra/'
FONTS = {}
def font(style):
    if style not in FONTS:
        name = {'r':'Carlito-Regular','b':'Carlito-Bold','i':'Carlito-Italic','bi':'Carlito-BoldItalic'}[style]
        FONTS[style] = ImageFont.truetype(D+name+'.ttf', 950)  # 950 px = 9.5pt *100
    return FONTS[style]
NB = '\u00a0'
def w(text, style='r', size=9.5):
    return font(style).getlength(text) / 100.0 * (size/9.5)
def wrap_rows(segs, width=515.9, indent=0.0):
    """segs: list of (text, style). Returns number of rows (greedy), and last-row fill (pt)."""
    avail = width - indent
    # tokenise into words keeping style; spaces breakable, nbsp not
    toks = []
    for text, st in segs:
        cur = ''
        for ch in text:
            if ch == ' ':
                if cur: toks.append((cur, st)); cur = ''
                toks.append((' ', st))
            else:
                cur += ch
        if cur: toks.append((cur, st))
    rows = 1; x = 0.0; pending_space = 0.0
    for t, st in toks:
        if t == ' ':
            pending_space = w(' ', st); continue
        ww = w(t, st)
        if x == 0: x = ww; pending_space = 0
        elif x + pending_space + ww <= avail: x += pending_space + ww; pending_space = 0
        else: rows += 1; x = ww; pending_space = 0
    return rows, x
def typo(s):
    import re
    s = re.sub(r' ([;:!?»])', NB+r'\1', s)
    s = re.sub(r'(«) ', r'\1'+NB, s)
    return s
if __name__ == '__main__':
    pass
```

Exemple d'usage de l'estimateur : largeur utile 515,9 pt pour un paragraphe, 497,9 pt pour une puce ; résultat attendu pour le Profil français : 3 lignes, dernière ligne à environ 442 pt (réserve d'environ 74 pt).

```python
from est import wrap_rows, typo
rows, last = wrap_rows([(typo(profil_fr), "r")], width=515.9)   # styles : r, b, i, bi
print(rows, round(515.9 - last, 1))                              # nombre de lignes, réserve sur la dernière
```

## 6. Budget de la page

| Mesure (variante de contrôle) | Valeur |
|---|---|
| Lignes de corps de ce CV (FR et EN) | 38 (Profil 3, compétences 6, expérience 9, projets 13, formation 4, formations complémentaires 2, langues 1) |
| Lignes de corps que tient le modèle | 39, avec 8 pt de réserve |
| Hauteur d'une ligne de corps | 13,34 pt |
| Réserve en bas de page | 20,4 pt en français comme en anglais |
| Largeur utile | 515,9 pt (paragraphe), 497,9 pt (puce), soit environ 125 à 130 caractères |

Ajouter une ligne de corps laisse donc environ 7 pt de réserve : c'est la limite acceptée. Ajouter deux lignes fait déborder le CV sur une deuxième page : il faut alors en retirer une ailleurs. Une ligne d'entrée (titre et date) occupe une ligne ; un projet complet (titre, pile, lien, deux puces) en occupe cinq.

## 7. Pièges rencontrés

- Le dossier de travail d'une session disparaît avec elle : le générateur a dû être reconstruit à partir de [[modele-cv-generateur]]. Garder cette note et celle du générateur à jour, et toujours repasser par `assemble.py`.
- Premier jet sur deux pages (le français dépassait d'une à deux lignes, l'anglais de deux) : Profil ramené à trois lignes, phrases raccourcies. Mesurer les deux langues séparément : leurs lignes pleines ne tombent pas aux mêmes endroits.
- Espaces insécables : « de bout en bout » est collé pour éviter une ligne qui finit sur « de », mais un groupe collé plus long pousse un mot à la ligne suivante. Remesurer après chaque ajout.
- Dernière ligne d'un paragraphe trop proche du bord droit (à 539 à 547 pt sur 555,6 pt) : Word, dont les métriques diffèrent un peu, peut la renvoyer à la ligne suivante et déborder la page. Garder au moins 15 pt de réserve sur la dernière ligne de chaque paragraphe (ici, cinq lignes ont été raccourcies à 525 pt au plus).
- Une seule ligne de pile pour deux projets attribuait à l'assistant RH des technologies du RAG médical (embeddings Gemini, Render, Vercel) : une ligne par projet.
- Le titre peut sembler écrit « Développpeur » dans un aperçu réduit : artefact de rééchantillonnage. Vérifier avec `pdftotext` et un recadrage à haute résolution avant de corriger.
- `pdftotext -bbox` montre les titres de section coupés (« LA NGUES ») à cause de l'espacement de +1 pt entre les lettres ; le texte extrait sans cette option est intact (important pour les logiciels de tri).
- Les identifiants d'images du Word doivent être uniques (fonction `uniqueDocPrIds` du générateur), sinon la validation échoue.
- Les termes exclus et les compétences non confirmées ne reviennent pas par une copie depuis un ancien CV : relancer le contrôle par `grep` du §3 à chaque génération.

## 8. Modifications courantes

### 8.1 Ajouter la Licence 4

Ne rien écrire tant que programme, établissement et dates ne sont pas connus (D19 et D22 du [[2026-10-27_journal-des-decisions]]). Ensuite, dans la fonction `edu()` du bloc de contenu, insérer avant l'entrée de l'ISI une entrée au même format que les deux autres : un titre en `tt(B("français", "anglais"))` et la date en second argument de `entry(...)`, par exemple `entry(tt(B("<intitulé FR>", "<intitulé EN>")), "<dates>")`. Elle occupe une ligne (réserve restante : environ 7 pt) à condition que le titre tienne sur environ 125 caractères avec la date ; sinon raccourcir, ou retirer la ligne « Enseignements » (une ligne). Adapter aussi la fin du Profil si le statut change (stage de fin de cycle, par exemple).

### 8.2 Dernière phrase du Profil

La phrase actuelle est « Je recherche un premier poste ou un stage encadré, à Dakar. » (hybride, [[strategie-candidature-par-type]] §7). Les variantes par route sont dans ce même paragraphe de la stratégie. Il reste environ 74 pt libres sur la dernière ligne du Profil français (une quinzaine de caractères) et environ 110 pt en anglais : au-delà, le Profil passe à quatre lignes et il faut compenser. Aucune disponibilité n'est indiquée tant qu'Exhorte ne l'a pas donnée.

### 8.3 Variante sans téléphone

Dans `build_model.js` assemblé (pas dans la note du générateur, qui sert à tous les CV), retirer de `header(cv)` l'élément `...item("phone", …)` et le `gap()` qui le suit. Le PDF compte alors neuf liens au lieu de dix. Pas de changement de pagination.

### 8.4 Projets

Chaque projet est un bloc indépendant de `proj()` (entrée, ligne de pile, ligne de liens, puces). Retirer un bloc libère 3 à 5 lignes. Pour ajouter Trading OS, FinFlow ou un autre projet (trois lignes au minimum), retirer d'abord un bloc de taille équivalente : le système bancaire distribué (trois lignes) est le candidat naturel. Trading OS n'a pas de lien public tant que son dépôt est privé (état du 26 oct.) : ne mettre ni `codeLine` ni lien cassé.

### 8.5 Décliner pour une entreprise

Ne pas modifier `GENERAL` en place. Ajouter dans `CVS` une entrée qui reprend `GENERAL` et remplace seulement ce qui change :

```text
{ ...GENERAL, id: "fr-acme", lang: "fr", file: "CV_Exhorte_BABOKA_MBOUMBA_<Entreprise>.docx",
  docTitle: B("…", "…"), titleLine: B("…", "…"), profile: B("…", "…"), proj: () => [ … ] }
```

Les phrases du Profil et de la lettre citent un fait précis de l'offre ou de l'entreprise (règle de [[INSTRUCTIONS-PROJET]]) ; aucune compétence exclue n'est ajoutée pour coller à une annonce.

## 9. Empreintes des fichiers livrés le 27 oct. 2026

SHA-256 identiques dans l'espace de travail et dans `DOCUMENTATION/CV/Dev/General/`. Si une empreinte a changé, le fichier a été modifié après la livraison (par exemple retouché dans Word).

| Fichier | Taille (octets) | SHA-256 |
|---|---|---|
| `CV_Exhorte_BABOKA_MBOUMBA_General_FR.docx` | 23 745 | `c551933c6fc6e42a310ee1e37709f38ad8f14ea6b595809bafc28c394aef3fb3` |
| `CV_Exhorte_BABOKA_MBOUMBA_General_FR.pdf` | 74 042 | `e1d47fec55ed7c8290f3e2e11d930a46d6b32f80970e047c2a688129c37686d3` |
| `CV_Exhorte_BABOKA_MBOUMBA_General_EN.docx` | 23 627 | `d219dad97c08856aa8edc70787f43b6a06c3b91db5f700f7115923de8173685e` |
| `CV_Exhorte_BABOKA_MBOUMBA_General_EN.pdf` | 71 782 | `d87af7010bd1534e77fbce45104b30ca5a96763d79a482386b850a80ecff03a1` |
