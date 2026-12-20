// Détection du débordement horizontal sur plusieurs vues, à une largeur donnée.
//
// Usage : coller ce code dans l'outil d'exécution JavaScript du navigateur
// (ex. javascript_tool du navigateur intégré), sur une page de l'application
// (même origine). Adapter VIEWS et WIDTH. Chaque vue est chargée dans une
// iframe invisible de WIDTH × HEIGHT px ; on mesure scrollWidth et on liste les
// éléments dont le bord droit dépasse la fenêtre.
//
// Résultat attendu : scrollW === vw pour chaque vue. Des cellules de tableau
// signalées sont normales si le tableau défile dans son propre conteneur
// (overflow-x-auto) — la page, elle, ne doit jamais défiler.

const VIEWS = ["/", "/preview-ui?view=dashboard", "/preview-ui?view=empty"];
const WIDTH = 375;
const HEIGHT = 812;
const SETTLE_MS = 1500; // laisser le temps aux polices, à l'hydratation et aux animations

const results = {};
for (const url of VIEWS) {
  const frame = document.createElement("iframe");
  frame.style.cssText = `position:fixed;left:0;top:0;width:${WIDTH}px;height:${HEIGHT}px;opacity:0;pointer-events:none;border:0`;
  document.body.appendChild(frame);
  await new Promise((resolve) => {
    frame.onload = resolve;
    frame.src = url;
  });
  await new Promise((r) => setTimeout(r, SETTLE_MS));
  const doc = frame.contentDocument;
  const vw = doc.documentElement.clientWidth;
  const offenders = [...doc.querySelectorAll("body *")]
    .filter((el) => el.getBoundingClientRect().right > vw + 1)
    .filter((el) => !el.closest("[data-slot=table-container], .overflow-x-auto"))
    .slice(0, 6)
    .map((el) => `${el.tagName.toLowerCase()}.${String(el.className?.baseVal ?? el.className).slice(0, 70)} (${Math.round(el.getBoundingClientRect().width)}px)`);
  results[url] = { vw, scrollW: doc.documentElement.scrollWidth, ok: doc.documentElement.scrollWidth <= vw, offenders };
  frame.remove();
}
results;
