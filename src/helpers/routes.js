// Maps what a visitor types or clicks to a real page on the site.
export const ROUTE_MAP = {
  "all": "/all",
  "all content": "/all",
  "everything about you": "/all",
  "about": "/about",
  "about me": "/about",
  "projects": "/projects",
  "works": "/works",
  "experience": "/experience",
  "education": "/education",
  "awards": "/awards",
  "awards & certificates": "/awards",
  "certificates": "/awards",
  "education & awards": "/education",
  "writing": "/writing",
  "technical writing": "/writing",
  "blog": "/blog",
  "images": "/images",
  "social": "/social",
};

export function resolveRoute(term) {
  if (!term) return "/all";
  const key = String(term).trim().toLowerCase();
  if (ROUTE_MAP[key]) return ROUTE_MAP[key];
  if (key.startsWith("/")) return key;
  return "/all";
}