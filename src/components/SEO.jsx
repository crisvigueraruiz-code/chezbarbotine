import React from 'react';

const SEO = ({
  title,
  description,
  keywords,
  image,
  type = 'website',
  url = 'https://chezbarbotine.vercel.app',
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

      createMeta('description', description);
      createMeta('keywords', keywords);
      createMetaProperty('og:title', title);
      createMetaProperty('og:description', description);
      createMetaProperty('og:type', type);
      createMetaProperty('og:url', url);
      createMetaProperty('og:image', image);
      createMetaProperty('twitter:card', 'summary_large_image');
      createMetaProperty('twitter:title', title);
      createMetaProperty('twitter:description', description);

      setDidMount(true);
    }
  }, [title, description, keywords, image, type, url]);

  return null;
};

export default SEO;