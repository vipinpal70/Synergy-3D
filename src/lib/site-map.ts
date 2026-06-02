export const sitePages = [
  "home",
  "products",
  "product",
  "talks",
  "about",
  "member",
  "education",
  "articles",
  "webinars",
  "stories",
  "callback",
  "integrations",
] as const;

export type SitePage = (typeof sitePages)[number];
