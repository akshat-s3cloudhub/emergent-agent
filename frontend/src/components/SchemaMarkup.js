import React from 'react';

const SchemaMarkup = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "CocoonIT Services (CCIT)",
    "alternateName": "CCIT Cloud Solutions",
    "url": "https://cocoonitservices.com",
    "description": "Microsoft Gold Cloud Solutions Partner specializing in Azure Cloud Migration Services for retail organizations",
    "award": "Microsoft Gold Cloud Solutions Partner"
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Azure Cloud Migration Services",
    "provider": {
      "@type": "Organization",
      "name": "CocoonIT Services (CCIT)",
      "awardName": "Microsoft Gold Cloud Solutions Partner"
    },
    "areaServed": "Global",
    "audience": {
      "@type": "Audience",
      "audienceType": "Retail Industry CTOs and CIOs"
    },
    "offers": {
      "@type": "Offer",
      "description": "End-to-end Azure cloud migration services including Storage, SQL Server, SAP, and Application migration"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How long does Azure cloud migration take for retail systems?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Timeline depends on complexity: small setups (2-4 weeks), mid-sized (2-3 months), enterprise SAP systems (4-6 months). Our proven framework accelerates this by 50%, and we work around peak retail seasons to minimize disruption."
        }
      },
      {
        "@type": "Question",
        "name": "What does Azure cloud migration cost for retail?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Costs vary: $50K-$500K+ based on scope. We achieve 20% savings via optimization. Use Azure Pricing Calculator for estimates; our business case shows clear ROI."
        }
      },
      {
        "@type": "Question",
        "name": "Will migrating to Azure disrupt my retail operations?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We use phased migration, off-peak scheduling, and rollback plans to ensure minimal disruption. Most migrations achieve 99.9% uptime. Critical systems like POS stay operational throughout."
        }
      },
      {
        "@type": "Question",
        "name": "How do I choose between lift-and-shift and refactoring for my retail apps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Lift-and-shift is faster for stable legacy apps needing quick cloud benefits. Refactor/replatform suits apps requiring modernization for cloud-native features (auto-scaling, AI). We assess your apps and recommend the best fit based on ROI and business goals."
        }
      },
      {
        "@type": "Question",
        "name": "Is Azure compliant for retail (PCI-DSS, GDPR)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Azure is PCI-DSS Level 1 certified and GDPR-compliant. We configure your environment to meet retail compliance standards and provide audit-ready documentation."
        }
      },
      {
        "@type": "Question",
        "name": "What post-migration support do you provide?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer Azure cloud optimization, security, ongoing management, and 24/7 monitoring. Our retainer model includes cost optimization, performance tuning, and compliance updates to ensure your retail operations run smoothly."
        }
      }
    ]
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "Azure Cloud Migration Process for Retail",
    "description": "Four-phase proven methodology for migrating retail systems to Azure cloud",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Assessment",
        "text": "Comprehensive cloud readiness assessment identifying quick wins, dependencies, and migration priorities for your retail systems."
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Migrate",
        "text": "Execute migration using lift-and-shift or refactor strategies with Azure Migrate tools, ensuring minimal downtime and data integrity."
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Optimize",
        "text": "Streamline cloud resources, implement governance, and enhance performance to maximize ROI and operational efficiency."
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Secure & Manage",
        "text": "Deploy Azure security services, compliance monitoring, and ongoing management to protect and maintain your retail infrastructure."
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
    </>
  );
};

export default SchemaMarkup;
