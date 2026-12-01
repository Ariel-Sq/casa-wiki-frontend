/** Brand constants shared by SEO metadata, structured data and the footer. */
export const SITE_NAME = 'Casa Wiki Muebles & Diseño';
export const SITE_SHORT_NAME = 'Casa Wiki';
export const SITE_DESCRIPTION =
  'Muebles de álamo macizo con fabricación nacional y terminaciones en laca poliuretánica. Piezas simples para todos los días, coordinadas por WhatsApp.';

export const INSTAGRAM_URL = 'https://www.instagram.com/casawiki/';
export const FACEBOOK_URL = 'https://www.facebook.com/Casawiki/';
export const TIKTOK_URL = 'https://www.tiktok.com/@casawiki';
export const CONTACT_EMAIL = 'casawiki.tienda@gmail.com';

/**
 * Gmail compose URL. A plain `mailto:` link does nothing on machines without
 * a mail client configured, so the contact links open Gmail in the browser.
 */
export function gmailComposeUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: CONTACT_EMAIL,
  });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const GMAIL_COMPOSE_URL = gmailComposeUrl();
