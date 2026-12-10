// ---------------------------------------------------------------
// Page titles and descriptions for Google. Plain JavaScript only:
// the browser uses it to update each page, and the build uses it to
// write every page's HTML, the sitemap and structured data.
// ---------------------------------------------------------------
import { posts } from "./blog.js";

export const SITE = "https://indenio.com";
export const SITE_NAME = "Indenio";
export const DEFAULT_IMAGE = `${SITE}/assets/og/indenio-og.jpg`;

const pages = {
  "/": {
    title: "Indenio | Web Design & SEO Agency for UK, US & Australia",
    description: "Custom WordPress websites, WooCommerce stores, SEO and digital marketing for businesses in the UK, USA and Australia. Free consultation and a fixed quote within 24 hours.",
    priority: 1.0,
  },
  "/about": {
    title: "About Indenio | Web Design & Digital Marketing Agency",
    description: "Indenio is a web design, SEO and digital marketing agency working with businesses in the UK, USA, Australia and Norway since 2019. Meet the team behind the work.",
    priority: 0.7,
  },
  "/service": {
    title: "Web Design, SEO & Marketing Services | Indenio",
    description: "WordPress web design, WooCommerce stores, SEO, social media, Meta and Google Ads, UI/UX and branding for businesses in the UK, USA and Australia.",
    priority: 0.9,
  },
  "/service/web": {
    title: "WordPress Web Design & Development Agency | Indenio",
    description: "Custom, fast, mobile-friendly WordPress websites for small businesses in the UK, USA and Australia, with SEO built in from day one. Get a free quote.",
    priority: 0.9,
  },
  "/service/ecommerce": {
    title: "WooCommerce Development Agency | Online Stores | Indenio",
    description: "WooCommerce online stores with Stripe payments, custom product options and fast checkouts for UK, US and Australian businesses. Get a fixed quote.",
    priority: 0.9,
  },
  "/service/seo": {
    title: "SEO Services for UK, US & Australian Businesses | Indenio",
    description: "Technical SEO, local SEO, Google Business Profile optimisation and SEO content that gets your business found on Google. Monthly SEO packages available.",
    priority: 0.9,
  },
  "/service/media": {
    title: "Social Media Marketing & Meta Ads Management | Indenio",
    description: "Social media management, Facebook and Instagram ads and Google Ads with proper conversion tracking, for businesses in the UK, USA and Australia.",
    priority: 0.8,
  },
  "/service/mobile": {
    title: "Mobile App Development for iOS & Android | Indenio",
    description: "iOS and Android app design and development connected to your website or store, from prototype to App Store launch.",
    priority: 0.6,
  },
  "/service/software": {
    title: "Custom Software, Portals & Automation | Indenio",
    description: "Custom web applications, dashboards, client portals and lead-funnel automation that remove manual work from your business.",
    priority: 0.6,
  },
  "/service/uiux": {
    title: "UI/UX Design Services in Figma | Indenio",
    description: "User journeys, wireframes and high-fidelity Figma designs with clickable prototypes for websites and apps.",
    priority: 0.6,
  },
  "/service/branding": {
    title: "Logo Design & Branding Services | Indenio",
    description: "Logo design, colour palettes, typography and brand guidelines that make your business memorable and consistent everywhere.",
    priority: 0.6,
  },
  "/service/stationary": {
    title: "Business Stationery & Print Design | Indenio",
    description: "Business cards, letterheads, flyers, brochures and menus designed to match your brand and delivered print-ready.",
    priority: 0.5,
  },
  "/service/development": {
    title: "Website, E-commerce & App Development | Indenio",
    description: "Custom websites, WooCommerce stores, mobile apps and software built to be fast, secure and easy to manage.",
    priority: 0.7,
  },
  "/service/graphics": {
    title: "Design & Branding Services | Indenio",
    description: "UI/UX design, logo and brand identity, and print design that make your business look as good as it is.",
    priority: 0.6,
  },
  "/service/marketing": {
    title: "Digital Marketing: SEO, Social Media & Ads | Indenio",
    description: "SEO, social media management and paid ads that bring the right customers to your website and turn them into enquiries.",
    priority: 0.8,
  },
  "/project": {
    title: "Portfolio | Websites, Stores & Campaigns | Indenio",
    description: "Websites, WooCommerce stores, apps, logos and marketing campaigns Indenio has built for clients in the UK, USA, Australia, Norway and Pakistan.",
    priority: 0.8,
  },
  "/ourprocess": {
    title: "Our Process | How We Build Your Website | Indenio",
    description: "A simple four-step process from discovery call to launch, with design approval before development and updates on WhatsApp at every step.",
    priority: 0.5,
  },
  "/contact": {
    title: "Contact Indenio | Free Consultation & Quote",
    description: "Message Indenio on WhatsApp or fill in the form for a free consultation and a clear, fixed quote within 24 hours. Serving the UK, USA and Australia.",
    priority: 0.8,
  },
  "/faq": {
    title: "FAQs | Working With Indenio",
    description: "Answers to common questions about our web design, SEO and marketing services, timelines, support and working with international clients.",
    priority: 0.5,
  },
  "/blog": {
    title: "Blog | Web Design, SEO & Marketing Tips | Indenio",
    description: "Practical guides on website costs, WordPress, WooCommerce, SEO, local SEO and website speed for small businesses in the UK, USA and Australia.",
    priority: 0.8,
  },
  "/privacypolicy": {
    title: "Privacy Policy | Indenio",
    description: "How Indenio collects, uses and protects your personal information.",
    priority: 0.2,
  },
  "/termcondition": {
    title: "Terms & Conditions | Indenio",
    description: "The terms that apply when you use the Indenio website and services.",
    priority: 0.2,
  },
};

// Blog posts
for (const p of posts) {
  pages[`/blog/${p.slug}`] = {
    title: `${p.title} | Indenio`,
    description: p.description,
    image: `${SITE}/assets/og/blog-${p.slug}.jpg`,
    type: "article",
    post: p,
    priority: 0.7,
  };
}

export const seoPages = pages;

// Old template URLs: they redirect in the app; Google is told not to index them.
export const legacyRedirects = {
  "/home2": "/", "/home3": "/", "/team": "/about", "/team/team-details": "/about", "/pricing": "/contact",
  "/blog-sidebar": "/blog", "/blog/blog-details": "/blog", "/blog/web-blog-details": "/blog",
  "/blog/mobile-blog-details": "/blog", "/blog/why-blog-details": "/blog",
  "/service/service-details": "/service", "/project/project-details": "/project",
};

export function getSeo(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return seoPages[path] || null;
}

// Structured data (schema.org) for the whole business
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE}/#organization`,
  name: "Indenio",
  url: SITE,
  logo: `${SITE}/assets/img/indenio-logo.webp`,
  image: DEFAULT_IMAGE,
  description: "Web design, WooCommerce development, SEO and digital marketing agency serving businesses in the UK, USA and Australia.",
  email: "info@indenio.com",
  telephone: "+92 345 4943966",
  foundingDate: "2019",
  address: {
    "@type": "PostalAddress",
    streetAddress: "16 Hill Crest, Bar Hill",
    addressLocality: "Cambridge",
    postalCode: "CB23 8TG",
    addressCountry: "GB",
  },
  areaServed: [
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Australia" },
    { "@type": "Country", name: "Norway" },
    { "@type": "Country", name: "Pakistan" },
  ],
  sameAs: [
    "https://www.facebook.com/share/1FEQz9PEiq/",
    "https://www.instagram.com/indenioteam",
    "https://www.linkedin.com/company/indeniocompany/",
  ],
  knowsAbout: ["Web design", "WordPress development", "WooCommerce", "Search engine optimisation", "Local SEO", "Social media marketing", "Meta Ads", "Google Ads", "UI/UX design", "Branding"],
};

export function articleSchema(p) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    image: `${SITE}/assets/og/blog-${p.slug}.jpg`,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    author: { "@type": "Organization", name: "Indenio", url: SITE },
    publisher: { "@id": `${SITE}/#organization` },
    mainEntityOfPage: `${SITE}/blog/${p.slug}`,
    keywords: (p.keywords || []).join(", "),
  };
}
