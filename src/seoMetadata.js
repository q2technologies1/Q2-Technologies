import { projects } from "./projects.js";
import { services } from "./services.js";
import { teamMembers } from "./teamMembers.js";

const siteName = "Q2 Technologies";
const defaultImage = "/images/banner/banner-1.jpg";
const defaultImageAlt = "A team collaborating around a laptop";
const defaultKeywords = [
  "website development",
  "web application development",
  "ERP and CRM software",
  "SEO",
  "digital marketing",
  "Mohali",
  "India",
];

const homeMetadata = {
  title: "Website Development & Digital Marketing | Q2 Technologies",
  description:
    "Q2 Technologies builds websites, web applications, and ERP and CRM software, and provides SEO and digital marketing services for growing businesses.",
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
  "/services": {
    title: "Web Development & Digital Marketing Services | Q2 Technologies",
    description:
      "Explore Q2 Technologies services, including website and web app development, ERP and CRM software, SEO, and digital marketing.",
    keywords: [
      "website development services",
      "web app development",
      "ERP CRM development",
      "SEO services",
      "digital marketing",
    ],
  },
  "/projects": {
    title: "Web Development Projects | Q2 Technologies",
    description:
      "Explore Q2 Technologies projects, including web applications and business websites built for real customer needs.",
    keywords: ["web development portfolio", "web application projects", "website case studies"],
  },
  "/team": {
    title: "Our Team | Q2 Technologies",
    description:
      "Meet the people behind Q2 Technologies and learn about the team working on web development and digital services.",
    keywords: ["Q2 Technologies team", "web development team", "digital services experts"],
    robots: "noindex, follow",
  },
  "/contact": {
    title: "Contact Q2 Technologies | Mohali, India",
    description:
      "Contact Q2 Technologies about website development, software, SEO, or digital marketing. We are based in Mohali, India.",
    keywords: ["contact Q2 Technologies", "web development Mohali", "digital agency India"],
  },
  "/news-grid": {
    title: "Insights & News | Q2 Technologies",
    description:
      "Read Q2 Technologies insights about websites, web applications, software, SEO, and digital marketing.",
    keywords: ["web development articles", "SEO insights", "digital marketing news"],
  },
  "/news-details": {
    title: "Digital Insights | Q2 Technologies",
    description:
      "Read practical insights from Q2 Technologies on web development, software, SEO, and digital marketing.",
    keywords: ["web development insights", "software articles", "digital marketing advice"],
    type: "article",
  },
  "/faq": {
    title: "Frequently Asked Questions | Q2 Technologies",
    description:
      "Find answers to common questions about Q2 Technologies website development, software, SEO, and digital marketing services.",
    keywords: ["Q2 Technologies FAQ", "web development questions", "digital marketing questions"],
  },
  "/pricing": {
    title: "Service Pricing | Q2 Technologies",
    description:
      "Explore Q2 Technologies service options and get in touch to discuss a solution that fits your project requirements.",
    keywords: ["web development pricing", "software development services", "digital marketing services"],
  },
  "/testimonial": {
    title: "Client Testimonials | Q2 Technologies",
    description:
      "Read client feedback about working with Q2 Technologies on websites, software, and digital services.",
    keywords: ["Q2 Technologies reviews", "client testimonials", "digital agency feedback"],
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
  "/shop-products": {
    title: "Products | Q2 Technologies",
    description: "Browse products available on the Q2 Technologies website.",
    keywords: ["Q2 Technologies products", "online shop"],
  },
  "/shop-products-sidebar": {
    title: "Products | Q2 Technologies",
    description: "Browse products available on the Q2 Technologies website.",
    keywords: ["Q2 Technologies products", "online shop"],
    canonicalPath: "/shop-products",
  },
  "/shop-product-details": {
    title: "Product Details | Q2 Technologies",
    description: "View product information from Q2 Technologies.",
    keywords: ["Q2 Technologies product details", "online shop"],
  },
  "/shop-cart": {
    title: "Shopping Cart | Q2 Technologies",
    description: "Review items in your Q2 Technologies shopping cart.",
    keywords: ["shopping cart", "Q2 Technologies"],
    robots: "noindex, follow",
  },
  "/shop-checkout": {
    title: "Checkout | Q2 Technologies",
    description: "Continue to checkout for items in your Q2 Technologies shopping cart.",
    keywords: ["checkout", "Q2 Technologies"],
    robots: "noindex, follow",
  },
  "/404": {
    title: "Page Not Found | Q2 Technologies",
    description: "The page you requested could not be found. Visit Q2 Technologies home to continue browsing.",
    keywords: defaultKeywords,
    robots: "noindex, follow",
  },
};

const alternateHomePaths = new Set([
  "/index-1-dark",
  "/index-1-rtl",
  "/index-1-single",
  "/index-2",
  "/index-2-dark",
  "/index-2-single",
  "/index-3",
  "/index-3-dark",
  "/index-3-single",
  "/index-4",
  "/index-4-dark",
  "/index-4-single",
]);

const fallbackNotFoundMetadata = {
  ...metadataByPath["/404"],
  canonicalPath: "/404",
};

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

  if (alternateHomePaths.has(pathname)) {
    return {
      ...homeMetadata,
      canonicalPath: "/",
      robots: "noindex, follow",
    };
  }

  if (pathname === "/service-details") {
    const serviceSlug = new URLSearchParams(search).get("service");
    const service = services.find((item) => item.slug === serviceSlug) || services[0];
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

  if (pathname === "/team-details") {
    const memberId = new URLSearchParams(search).get("member");
    const member = teamMembers.find((item) => item.id === memberId) || teamMembers[0];
    return {
      title: `${member.name} | ${siteName}`,
      description: `Meet ${member.name}, ${member.designation} at Q2 Technologies, and learn about our web development and digital services.`,
      keywords: [member.name, member.designation, "Q2 Technologies team", "web development"],
      image: member.image,
      imageAlt: `${member.name}, ${member.designation} at Q2 Technologies`,
      canonicalPath: pathname,
      canonicalQuery: { member: member.id },
      robots: "noindex, follow",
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
  structuredData.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}#organization`,
        name: siteName,
        url: siteUrl,
        email: "work.q2tecnologies@gmail.com",
        logo: new URL("/images/q2-logo-orange.webp", window.location.origin).href,
        address: {
          "@type": "PostalAddress",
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
    ],
  });
}
