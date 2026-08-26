/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string;
  ogType?: string;
  structuredData?: Record<string, any> | Record<string, any>[];
}

const BASE_URL = 'https://www.mystatementai.in';

export function updateSeoMetadata(config: SeoConfig) {
  // 1. Update Document Title
  if (config.title) {
    document.title = config.title;
  }

  const getOrCreateMeta = (attrName: string, attrVal: string): HTMLMetaElement => {
    let el = document.querySelector(`meta[${attrName}="${attrVal}"]`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    return el;
  };

  // 2. Standard Meta Tags
  if (config.description) {
    getOrCreateMeta('name', 'description').setAttribute('content', config.description);
  }

  if (config.keywords) {
    getOrCreateMeta('name', 'keywords').setAttribute('content', config.keywords);
  }

  const canonicalUrl = `${BASE_URL}${config.canonicalPath.startsWith('/') ? config.canonicalPath : `/${config.canonicalPath}`}`;

  // 3. Canonical Link
  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // 4. Open Graph Tags
  getOrCreateMeta('property', 'og:title').setAttribute('content', config.title);
  if (config.description) {
    getOrCreateMeta('property', 'og:description').setAttribute('content', config.description);
  }
  getOrCreateMeta('property', 'og:url').setAttribute('content', canonicalUrl);
  getOrCreateMeta('property', 'og:type').setAttribute('content', config.ogType || 'website');
  getOrCreateMeta('property', 'og:site_name').setAttribute('content', 'StatementAI');
  getOrCreateMeta('property', 'og:image').setAttribute('content', `${BASE_URL}/og-image.png`);

  // 5. Twitter Card Tags
  getOrCreateMeta('name', 'twitter:card').setAttribute('content', 'summary_large_image');
  getOrCreateMeta('name', 'twitter:title').setAttribute('content', config.title);
  if (config.description) {
    getOrCreateMeta('name', 'twitter:description').setAttribute('content', config.description);
  }
  getOrCreateMeta('name', 'twitter:image').setAttribute('content', `${BASE_URL}/og-image.png`);

  // 6. JSON-LD Dynamic Schema
  if (config.structuredData) {
    const existingScript = document.getElementById('dynamic-json-ld');
    if (existingScript) {
      existingScript.remove();
    }
    const script = document.createElement('script');
    script.id = 'dynamic-json-ld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(config.structuredData);
    document.head.appendChild(script);
  }
}
