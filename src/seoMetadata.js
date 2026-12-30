import { projects } from "./projects.js";
import { getServiceBySlug } from "./services.js";
import { blogPosts, getBlogBySlug } from "./blogPosts.js";

const siteName = "Q2 Technologies";
const defaultImage = "/images/banner/banner-1.jpg";
const defaultImageAlt = "A team collaborating around a laptop";
const defaultKeywords = [
  "website development",
  "web application development",
  "mobile app development",
  "web development in Mohali",
  "web development in Chandigarh",
  "best development company in Mohali",
  "best development company in Chandigarh",
  "ERP and CRM software",
  "SEO",
  "digital marketing",
  "content creation",
  "AI automation",
  "RAG bot development",
  "Mohali",
  "Chandigarh",
  "India",
];

const homeMetadata = {
  title: "Web Development in Mohali & AI Solutions | Q2 Technologies",
  description:
    "Q2 Technologies provides web development in Mohali and Chandigarh, AI solutions, web and mobile apps, ERP and CRM software, SEO, and digital marketing for growing businesses.",
  keywords: defaultKeywords,
  image: defaultImage,
  imageAlt: defaultImageAlt,
};

const metadataByPath = {
  "/": homeMetadata,
  "/about": {
    title: "About Q2 Technologies | Web & Digital Solutions",
    description:
      "Meet Q2 Technologies, a digital solutions team helping businesses grow through clear, reliable web experiences and software.",
    keywords: ["about Q2 Technologies", "web development company", "digital solutions", "Mohali"],
  },
  "/careers": {
    title: "Careers at Q2 Technologies | Join Our Team",
    description:
      "Explore careers at Q2 Technologies. Share your experience and interest in building useful digital experiences, websites, apps, and software.",
    keywords: ["careers at Q2 Technologies", "digital careers", "web development jobs", "Mohali"],
  },
  "/services": {
    title: "Web, AI & Software Development Services | Q2 Technologies",
    description:
      "Explore website development, web and mobile apps, ERP and CRM, digital marketing, AI automation, and RAG bot development from Q2 Technologies in Mohali.",
    keywords: [
      "website development services",
      "web app development",
      "mobile app development",
      "ERP CRM development",
      "SEO services",
      "digital marketing",
      "content creation",
      "AI automation",
      "RAG bot development",
      "web development in Mohali",
      "web development in Chandigarh",
    ],
  },
  "/projects": {
    title: "Web Development Projects | Q2 Technologies",
    description:
      "Explore Q2 Technologies projects, including web applications and business websites built for real customer needs.",
    keywords: ["web development portfolio", "web application projects", "website case studies"],
  },
  "/contact": {
    title: "Contact Q2 Technologies | Mohali, India",
    description:
      "Contact Q2 Technologies about website development, software, SEO, or digital marketing. We are based in Mohali, India.",
    keywords: ["contact Q2 Technologies", "web development Mohali", "digital agency India"],
  },
  "/news-grid": {
    title: "Technology, AI & Web Development Insights | Q2 Technologies",
    description:
      "Explore practical articles about AI, business technology, and web development in Mohali and Chandigarh, including guides for choosing a development partner.",
    keywords: [
      "web development in Mohali",
      "best development company in Mohali",
      "best development company in Chandigarh",
      "AI solutions Chandigarh",
      "AI solutions Mohali",
      "technology insights",
    ],
  },
  "/news-details": {
    title: "Digital Insights | Q2 Technologies",
    description:
      "Read practical insights from Q2 Technologies on web development, software, SEO, and digital marketing.",
    keywords: ["web development insights", "software articles", "digital marketing advice"],
    type: "article",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Q2 Technologies",
    description:
      "Read how Q2 Technologies handles information shared through this website and how to contact us with privacy questions.",
    keywords: ["Q2 Technologies privacy policy", "website privacy", "personal information"],
  },
  "/terms-and-conditions": {
    title: "Terms and Conditions | Q2 Technologies",
    description:
      "Review the terms and conditions that apply to using the Q2 Technologies website and its content.",
    keywords: ["Q2 Technologies terms", "website terms and conditions"],
  },
  "/404": {
    title: "Page Not Found | Q2 Technologies",
    description: "The page you requested could not be found. Visit Q2 Technologies home to continue browsing.",
    keywords: defaultKeywords,
    robots: "noindex, follow",
  },
};

const fallbackNotFoundMetadata = {
  ...metadataByPath["/404"],
  canonicalPath: "/404",
};

function blogArticleMetadata(article, canonicalPath, robots) {
  return {
    title: `${article.title} | ${siteName}`,
    description: article.excerpt,
    keywords: article.keywords,
    image: article.image,
    imageAlt: article.imageAlt,
    type: "article",
    canonicalPath,
    article: {
      headline: article.title,
      keywords: article.keywords,
    },
    robots,
  };
}

function resolvePageMetadata(pathname, search, page) {
  if (page.pageRobots) {
    return {
      ...fallbackNotFoundMetadata,
      title: page.pageTitle || fallbackNotFoundMetadata.title,
      description: page.pageDescription || fallbackNotFoundMetadata.description,
      robots: page.pageRobots,
      canonicalPath: pathname,
    };
  }

  if (pathname === "/service-details") {
    const serviceSlug = new URLSearchParams(search).get("service");
    const service = getServiceBySlug(serviceSlug);
    return {
      title: `${service.title} | ${siteName}`,
      description: service.summary,
      keywords: [service.title, service.summary, "Q2 Technologies", "Mohali"],
      image: defaultImage,
      imageAlt: defaultImageAlt,
      canonicalPath: pathname,
      canonicalQuery: { service: service.slug },
      robots: serviceSlug && service.slug !== serviceSlug ? "noindex, follow" : undefined,
    };
  }

  if (pathname === "/news-details") {
    const articleSlug = new URLSearchParams(search).get("article");
    const article = getBlogBySlug(articleSlug) || blogPosts[0];
    return blogArticleMetadata(
      article,
      `/blogs/${article.slug}`,
      articleSlug && !getBlogBySlug(articleSlug) ? "noindex, follow" : undefined,
    );
  }

  const pathSegments = pathname.split("/").filter(Boolean);
  if (pathSegments.length === 2 && pathSegments[0] === "blogs") {
    const article = getBlogBySlug(pathSegments[1]);
    if (article) return blogArticleMetadata(article, pathname);
  }

  if (pathname === "/project-details") {
    const projectId = new URLSearchParams(search).get("project");
    const project = projects.find((item) => item.id === projectId) || projects[0];
    return {
      title: `${project.name} Case Study | ${siteName}`,
      description: project.description,
      keywords: [project.name, project.category, "web development project", "Q2 Technologies"],
      image: project.image,
      imageAlt: project.imageAlt,
      canonicalPath: pathname,
      canonicalQuery: { project: project.id },
      robots: projectId && project.id !== projectId ? "noindex, follow" : undefined,
    };
  }

  return metadataByPath[pathname] || fallbackNotFoundMetadata;
}

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function removeMeta(attribute, key) {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove();
}

function setCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }
  element.href = href;
}

export function updatePageMetadata(pathname, search, page) {
  const metadata = resolvePageMetadata(pathname, search, page);
  const canonicalUrl = new URL(metadata.canonicalPath || pathname, window.location.origin);
  Object.entries(metadata.canonicalQuery || {}).forEach(([key, value]) => {
    canonicalUrl.searchParams.set(key, value);
  });
  const absoluteImageUrl = new URL(metadata.image || defaultImage, window.location.origin).href;
  const description = metadata.description || homeMetadata.description;
  const keywords = (metadata.keywords || defaultKeywords).join(", ");
  const robots = metadata.robots || "index, follow, max-image-preview:large";
  const title = metadata.title || page.pageTitle || homeMetadata.title;
  const siteUrl = new URL("/", window.location.origin).href;

  document.title = title;
  document.documentElement.lang = "en-IN";
  setMeta("name", "description", description);
  setMeta("name", "keywords", keywords);
  setMeta("name", "author", siteName);
  setMeta("name", "robots", robots);
  setMeta("name", "googlebot", robots);
  setMeta("property", "og:type", metadata.type || "website");
  setMeta("property", "og:site_name", siteName);
  setMeta("property", "og:locale", "en_IN");
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", canonicalUrl.href);
  setMeta("property", "og:image", absoluteImageUrl);
  setMeta("property", "og:image:alt", metadata.imageAlt || defaultImageAlt);
  setMeta("name", "twitter:image:alt", metadata.imageAlt || defaultImageAlt);
  if (!metadata.image || metadata.image === defaultImage) {
    setMeta("property", "og:image:width", "1894");
    setMeta("property", "og:image:height", "900");
  } else {
    removeMeta("property", "og:image:width");
    removeMeta("property", "og:image:height");
  }
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  setMeta("name", "twitter:image", absoluteImageUrl);
  setCanonical(canonicalUrl.href);

  let structuredData = document.getElementById("q2-structured-data");
  if (!structuredData) {
    structuredData = document.createElement("script");
    structuredData.id = "q2-structured-data";
    structuredData.type = "application/ld+json";
    document.head.appendChild(structuredData);
  }
  const structuredDataGraph = [
    {
      "@type": "Organization",
      "@id": `${siteUrl}#organization`,
      name: siteName,
      url: siteUrl,
      email: "work.q2technologies@gmail.com",
      logo: new URL("/images/q2-logo-orange.webp", window.location.origin).href,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sector 74, Industrial Area",
        addressLocality: "Mohali",
        addressCountry: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      name: siteName,
      url: siteUrl,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl.href}#webpage`,
      url: canonicalUrl.href,
      name: title,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${siteUrl}#website` },
      about: { "@id": `${siteUrl}#organization` },
    },
  ];

  if (metadata.article) {
    structuredDataGraph.push({
      "@type": "BlogPosting",
      headline: metadata.article.headline,
      description,
      image: absoluteImageUrl,
      keywords: metadata.article.keywords.join(", "),
      author: { "@id": `${siteUrl}#organization` },
      publisher: { "@id": `${siteUrl}#organization` },
      mainEntityOfPage: { "@id": `${canonicalUrl.href}#webpage` },
      inLanguage: "en-IN",
    });
  }

  structuredData.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": structuredDataGraph,
  });
}
