import { siteConfig, swabhimanData } from "@/lib/data";

export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.title,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    url: siteConfig.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chhatrapati Sambhajinagar",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: [...Object.values(siteConfig.social), swabhimanData.liveUrl],
    founder: {
      "@type": "Organization",
      name: swabhimanData.name,
      url: swabhimanData.liveUrl,
    },
    knowsAbout: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "NestJS",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Supabase",
      "Docker",
      "AWS",
      "Tailwind CSS",
      "Capacitor Android",
      "Full Stack Development",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
