// Public facts shared by page metadata, JSON-LD, the sitemap and llms.txt.
// Never add private CMS content here.
export const SITE_URL = 'https://delete-tv.com';
export const SITE_NAME = 'DELETE TV';
export const FILMFREEWAY_URL = 'https://filmfreeway.com/DeleteTV';
export const INSTAGRAM_URL = 'https://www.instagram.com/delete_tv/';
export const CONTACT_EMAIL = 'office@delete-tv.com';
export const CAMPAIGN_NAME = 'Season 13 – Open Call 2027';

export const SITE_DESCRIPTION =
  'DELETE TV is an international platform for experimental film, video art and AI cinema, broadcasting seasons since 2015. Season 13 – Open Call 2027 is on FilmFreeway.';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const HOME_OG_IMAGE_ALT = 'DELETE TV: experimental film, video art and AI cinema';

export const absoluteUrl = (path) => new URL(path, SITE_URL).toString();

// Resize/re-encode Sanity CDN images. Other URLs are returned unchanged.
export function sanityImage(url, params) {
  if (!url?.startsWith('https://cdn.sanity.io/')) return url;
  return `${url}?${new URLSearchParams(params)}`;
}

// CMS-entered links are only rendered when they are ordinary web addresses.
export const safeHttpUrl = (url) => (/^https?:\/\//i.test(url ?? '') ? url : null);

export function breadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}
