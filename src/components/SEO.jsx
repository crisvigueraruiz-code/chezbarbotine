import React from 'react';

const SEO = ({
  title,
  description,
  keywords,
  image,
  type = 'website',
  url = 'https://chezbarbotine.vercel.app',
  locale = 'es_ES',
  siteName = 'Chez Barbotine',
}) => {
  const [didMount, setDidMount] = React.useState(false);

  React.useEffect(() => {
    if (!didMount) {
      // Actualizar título de la página
      document.title = title;

      // Crear meta tags si no existen
      const createMeta = (name, content) => {
        let meta = document.querySelector(`meta[name="${name}"]`);
        if (!meta) {
          meta = document.createElement('meta');
          meta.name = name;
          document.head.appendChild(meta);
        }
        meta.content = content;
      };

      const createMetaProperty = (property, content) => {
        let meta = document.querySelector(`meta[property="${property}"]`);
        if (!meta) {
          meta = document.createElement('meta');
          meta.property = property;
          document.head.appendChild(meta);
        }
        meta.content = content;
      };

      // Meta tags estándar
      createMeta('description', description);
      createMeta('keywords', keywords);
      createMetaProperty('og:title', title);
      createMetaProperty('og:description', description);
      createMetaProperty('og:type', type);
      createMetaProperty('og:url', url);
      createMetaProperty('og:image', image);
      createMetaProperty('og:locale', locale);
      createMetaProperty('og:site_name', siteName);
      createMetaProperty('twitter:card', 'summary_large_image');
      createMetaProperty('twitter:title', title);
      createMetaProperty('twitter:description', description);
      createMetaProperty('twitter:image', image);
      createMetaProperty('twitter:locale', locale);

      // Favicon y otros
      const favicon = document.querySelector('link[rel="icon"]');
      if (!favicon) {
        const link = document.createElement('link');
        link.rel = 'icon';
        link.href = '/favicon.ico';
        document.head.appendChild(link);
      }

      setDidMount(true);
    }
  }, [title, description, keywords, image, type, url, locale, siteName]);

  return null;
};

export default SEO;