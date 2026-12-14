// Public commercial routes only. Never capture account URLs, tokens or query strings.
const comparisonPages = new Set([
  "/comparar/cv-ats-vs-cv-convencional",
  "/comparar/cv-harvard-vs-cv-tradicional",
  "/comparar/plantilla-harvard-vs-moderna",
]);

export function isCommercialPath(pathname: string) {
  if (comparisonPages.has(pathname)) return true;
  return pathname === "/" || /^\/(?:cv-[a-z-]+|curriculum-[a-z-]+|crear-cv-online|crear-curriculum-vitae|hacer-cv-online|hacer-cv-con-ia|generador-de-cv-con-ia|modelo-de-curriculum-vitae|plantillas-curriculum|plantilla-harvard|resume-ready)$/.test(pathname);
}
