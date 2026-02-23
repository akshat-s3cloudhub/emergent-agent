import { useEffect } from 'react';

const SEOHead = ({ 
  title = "Microsoft Azure Cloud Migration Services & Solutions | CCIT",
  description = "Transform your retail operations with CCIT's Azure Cloud Migration Services. Achieve 50% faster migrations and 20% cost savings. Microsoft Gold Partner for Storage, SQL, SAP migration.",
  keywords = "Azure Cloud Migration Services, Storage migration to Azure, SQL Server Azure migration, SAP migration to Azure, Application migration Azure, Retail cloud migration, Microsoft Gold Cloud Partner"
}) => {
  useEffect(() => {
    // Update document title
    document.title = title;
    
    // Update or create meta tags
    const updateMetaTag = (name, content, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      
      meta.setAttribute('content', content);
    };

    // Standard meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    
    // Open Graph tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:type', 'website', true);
    
    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);

  }, [title, description, keywords]);

  return null;
};

export default SEOHead;
