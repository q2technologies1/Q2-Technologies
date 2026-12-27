import { projects } from "./projects.js";
import { services } from "./services.js";

const searchablePages = [
  { title: "Home", href: "/", keywords: "homepage main Q2 Technologies" },
  { title: "About Us", href: "/about", keywords: "company about" },
  { title: "Projects", href: "/projects", keywords: "portfolio case studies work" },
  { title: "Services", href: "/services", keywords: "solutions what we do" },
  { title: "Contact", href: "/contact", keywords: "contact us email phone location" },
  { title: "Blogs", href: "/news-grid", keywords: "blog articles news" },
  { title: "Blog Article", href: "/news-details", keywords: "news post" },
  { title: "FAQ", href: "/faq", keywords: "frequently asked questions help" },
  { title: "Pricing", href: "/pricing", keywords: "price plans packages" },
  { title: "Testimonials", href: "/testimonial", keywords: "reviews feedback" },
  { title: "Privacy Policy", href: "/privacy-policy", keywords: "privacy data" },
  { title: "Terms and Conditions", href: "/terms-and-conditions", keywords: "terms legal conditions" },
  { title: "Shop Products", href: "/shop-products", keywords: "shop store products" },
  { title: "Shopping Cart", href: "/shop-cart", keywords: "cart basket" },
  { title: "Checkout", href: "/shop-checkout", keywords: "order payment" },
  ...services.map((service) => ({
    title: service.title,
    href: `/service-details?service=${service.slug}`,
    keywords: `${service.slug} ${service.summary} ${service.overview}`,
  })),
  ...projects.map((project) => ({
    title: project.name,
    href: `/project-details?project=${project.id}`,
    keywords: `${project.category} ${project.description}`,
  })),
];

const unavailableSearchQueries = new Set([
  "team",
  "teams",
  "custom software",
  "custom software development",
]);

function normalizeSearchText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function resolveSearchPath(query) {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery || unavailableSearchQueries.has(normalizedQuery)) return "/404";

  const queryWords = normalizedQuery.split(/\s+/);
  let bestMatch = null;
  let bestScore = Infinity;

  for (const page of searchablePages) {
    const normalizedTitle = normalizeSearchText(page.title);
    const searchWords = normalizeSearchText(`${page.title} ${page.keywords}`).split(/\s+/);
    let score = Infinity;

    if (normalizedTitle === normalizedQuery) {
      score = 0;
    } else if (normalizedTitle.startsWith(normalizedQuery)) {
      score = 1;
    } else if (normalizedTitle.includes(normalizedQuery)) {
      score = 2;
    } else if (queryWords.every((word) => searchWords.some((searchWord) => searchWord.startsWith(word)))) {
      score = 3;
    }

    if (score < bestScore) {
      bestMatch = page;
      bestScore = score;
    }
  }

  return bestMatch?.href ?? "/404";
}

export function handleSearchSubmit(event) {
  event.preventDefault();
  const query = new FormData(event.currentTarget).get("search-field");
  const destination = typeof query === "string" ? resolveSearchPath(query) : "/404";
  window.location.assign(destination);
}
