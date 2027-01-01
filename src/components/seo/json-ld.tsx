import { newraShowcase, siteConfig, swabhimanData } from "@/lib/data";

export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: `${siteConfig.name} — ${siteConfig.title}`,
        description: siteConfig.description,
        inLanguage: "en-IN",
        publisher: { "@id": `${siteConfig.url}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: `${siteConfig.name} — Portfolio`,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        mainEntity: { "@id": `${siteConfig.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        jobTitle: siteConfig.title,
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.profileImage}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chhatrapati Sambhajinagar",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        sameAs: [...Object.values(siteConfig.social), swabhimanData.liveUrl],
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Dr. Babasaheb Ambedkar Marathwada University",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Government Polytechnic, Chhatrapati Sambhajinagar",
          },
        ],
        worksFor: {
          "@type": "Organization",
          name: newraShowcase.company,
          url: newraShowcase.websiteUrl,
        },
        founder: {
          "@type": "Organization",
          name: swabhimanData.name,
          url: swabhimanData.liveUrl,
        },
        knowsAbout: [
          "React.js",
          "Next.js",
          "TypeScript",
          "JavaScript",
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
          "Renewable Energy Platforms",
        ],
      },
      {
        "@type": "ItemList",
        name: "Featured Projects",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "SoftwareApplication",
              name: swabhimanData.name,
              applicationCategory: "LifestyleApplication",
              operatingSystem: "Web, Android",
              url: swabhimanData.liveUrl,
              description: swabhimanData.summary,
              author: { "@id": `${siteConfig.url}/#person` },
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "SoftwareApplication",
              name: "NewRa Lens / GridFlex",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              url: newraShowcase.websiteUrl,
              description:
                "Enterprise energy intelligence and electricity bill analysis platform.",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "CreativeWork",
              name: "NewRa Atlas 2.1",
              url: "https://github.com/ROHIT5552/atlas-2.0",
              description:
                "Indian power sector regulatory intelligence library across 36 states and union territories.",
            },
          },
          {
            "@type": "ListItem",
            position: 4,
            item: {
              "@type": "SoftwareApplication",
              name: "AI Buzzer",
              applicationCategory: "ProductivityApplication",
              operatingSystem: "Web",
              url: "https://ai-buzzer.vercel.app",
              description:
                "AI-powered productivity dashboard built with Next.js and React.",
            },
          },
          {
            "@type": "ListItem",
            position: 5,
            item: {
              "@type": "SoftwareApplication",
              name: "AgentCallback",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description:
                "AI-powered voice automation platform for managing customer callbacks using Next.js, Node.js, Supabase, Twilio, and Docker.",
            },
          },
          {
            "@type": "ListItem",
            position: 6,
            item: {
              "@type": "WebSite",
              name: "Technic Rubber Roller",
              url: "https://technicrubberroller.vercel.app",
              description: "Production industrial business web platform.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
