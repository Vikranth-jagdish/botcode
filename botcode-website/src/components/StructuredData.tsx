import { products } from "@/data/products";

const SITE_URL = "https://botcode.com";

export function StructuredData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BotCode",
    alternateName: "BotCode Web Technologies",
    url: SITE_URL,
    logo: `${SITE_URL}/BotCodeLogo.png`,
    foundingDate: "2005",
    description:
      "BotCode is an AI-native enterprise software company with 20 years of history building software for Fortune 500 innovators. Today focused on agentic AI for healthcare and education.",
    founder: {
      "@type": "Person",
      name: "Dr. Jagdish Devarajan",
      jobTitle: "Founder & CEO",
      sameAs: "https://in.linkedin.com/in/jagdishdevarajan",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "DevaDropa, No 7, Krishna Street, Nungambakkam",
      addressLocality: "Chennai",
      postalCode: "600034",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "admin@botcode.com",
      areaServed: ["NA", "EU", "ME", "AS"],
      availableLanguage: ["English"],
    },
    sameAs: [
      "https://in.linkedin.com/company/botcode",
      "https://in.linkedin.com/in/jagdishdevarajan",
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BotCode",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const productList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Product",
        name: p.title,
        description: p.description,
        brand: { "@type": "Brand", name: "BotCode" },
        category: p.category,
        url: `${SITE_URL}/products#${p.slug}`,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productList) }}
      />
    </>
  );
}
