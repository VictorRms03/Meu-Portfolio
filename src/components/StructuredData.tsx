import { siteConfig } from "@/data/site";
import { skills } from "@/data/skills";
import { heroSocials, contactSocials } from "@/data/socials";

const PROFILE_NETWORKS = ["GitHub", "Linkedin", "Instagram"];

export default function StructuredData() {
    const personId = `${siteConfig.url}/#person`;
    const websiteId = `${siteConfig.url}/#website`;

    const sameAs = Array.from(
        new Set(
            [...heroSocials, ...contactSocials]
                .filter((s) => PROFILE_NETWORKS.includes(s.name))
                .map((s) => s.link)
        )
    );

    const graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": websiteId,
                name: siteConfig.name,
                url: siteConfig.url,
                inLanguage: "pt-BR",
                publisher: { "@id": personId },
            },
            {
                "@type": "ProfilePage",
                "@id": `${siteConfig.url}/#profilepage`,
                url: siteConfig.url,
                name: siteConfig.title,
                description: siteConfig.description,
                inLanguage: "pt-BR",
                isPartOf: { "@id": websiteId },
                mainEntity: { "@id": personId },
            },
            {
                "@type": "Person",
                "@id": personId,
                name: siteConfig.name,
                url: siteConfig.url,
                image: `${siteConfig.url}${siteConfig.image}`,
                jobTitle: siteConfig.jobTitle,
                description: siteConfig.description,
                email: `mailto:${siteConfig.email}`,
                telephone: siteConfig.phoneTel,
                address: {
                    "@type": "PostalAddress",
                    addressLocality: siteConfig.location.city,
                    addressRegion: siteConfig.location.region,
                    addressCountry: siteConfig.location.country,
                },
                sameAs,
                knowsAbout: skills.map((s) => s.name),
                worksFor: {
                    "@type": "Organization",
                    name: "DevCore",
                },
                alumniOf: [
                    {
                        "@type": "EducationalOrganization",
                        name: "Instituto Federal de São Paulo (IFSP)",
                    },
                    {
                        "@type": "EducationalOrganization",
                        name: "Escola Técnica Estadual (ETEC)",
                    },
                ],
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
            }}
        />
    );
}
