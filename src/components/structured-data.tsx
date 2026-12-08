import { services } from "@/lib/services";
import { site } from "@/lib/site";

// Tells search engines who the business is, in schema.org format.
// See https://developers.google.com/search/docs/appearance/structured-data/organization
const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/logo-mark.png`,
      image: `${site.url}/opengraph-image.png`,
      description:
        "AI-assisted diagnostics, repair, maintenance, consulting, training, technical advisory, and cybersecurity for medical devices, electronic boards, and general electronics.",
      email: site.email,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Collingswood",
        addressRegion: "NJ",
        addressCountry: "US",
      },
      founder: {
        "@type": "Person",
        name: "Edward Kwaw Newton",
        jobTitle: "Biomedical and Clinical Engineer",
      },
      knowsAbout: [
        ...services.map((s) => s.title),
        "Medical devices",
        "Electronic boards",
        "General electronics",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      publisher: { "@id": `${site.url}/#business` },
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
