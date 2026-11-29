import { services } from "@/data/services";
import { businessHours, site } from "@/data/site";

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": site.schemaType,
        "@id": `${site.url}/#business`,
        name: site.name,
        alternateName: site.englishName,
        url: site.url,
        image: `${site.url}/hero-color-story.webp`,
        logo: `${site.url}/favicon.svg`,
        telephone: site.phoneE164,
        description: site.description,
        openingHoursSpecification: [{
          "@type": "OpeningHoursSpecification",
          dayOfWeek: businessHours.days,
          opens: businessHours.opens,
          closes: businessHours.closes,
        }],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: site.phoneE164,
            contactType: "customer service",
            areaServed: { "@type": "City", name: site.city },
            url: `${site.url}/contact`,
            availableLanguage: ["ar"],
          },
        ],
        areaServed: {
          "@type": "City",
          name: site.city,
          containedInPlace: { "@type": "AdministrativeArea", name: site.region },
        },
        // Only published service pages have offers; product prices and stock are not published.
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "خدمات تنفيذ دهانات عليا",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.shortTitle,
              url: `${site.url}/services/${service.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "ar-SA",
        publisher: { "@id": `${site.url}/#business` },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
