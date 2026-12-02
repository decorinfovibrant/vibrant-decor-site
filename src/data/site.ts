export const SITE = {
  name: 'Vibrant Decor',
  tagline: 'Custom Curtains & Window Blinds for Your Home',
  description:
    '100% online curtains and window blinds studio. We bring fabric samples to your home, measure your windows, and handle complete fitting.',
  url: import.meta.env.PUBLIC_SITE_URL || 'https://vibrantdecor.online',
  whatsappDisplay: '+91 89435 85755',
  whatsappNumber: '918943585755',
  whatsappBaseUrl: 'https://wa.me/918943585755',
  instagramUrl: 'https://www.instagram.com/vibrant__decor/',
  instagramDmUrl: 'https://ig.me/m/vibrant__decor',
  instagramHandle: '@vibrant__decor',
  businessModel: '100% Online · Home Sample Visit & Custom Fitting',
  ga4Id: import.meta.env.PUBLIC_GA4_ID || '',
  metaPixelId: import.meta.env.PUBLIC_META_PIXEL_ID || '',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${SITE.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Vibrant Decor, I would like to book a home visit for curtains or window blinds. Please share available dates.';

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', hasDropdown: true },
  { label: 'Services', href: '/services' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const CONFIRMED_SERVICES = [
  {
    id: 'product-consultation',
    title: 'Home Consultation',
    summary:
      'We discuss your rooms on WhatsApp or visit your home to check your window sizes, sunlight, and privacy needs.',
  },
  {
    id: 'selection-assistance',
    title: 'Sample & Product Selection',
    summary:
      'We bring fabric books and blind samples to your home so you can pick the right style beside your wall paint and furniture.',
  },
  {
    id: 'customisation',
    title: 'Custom Sizing & Stitching',
    summary:
      'Every curtain and blind is made to your exact window size—whether it is a bedroom, corner, or tall staircase window.',
  },
  {
    id: 'design-guidance',
    title: 'Simple Design Advice',
    summary:
      'Friendly help to pick colours, fabric thickness, curtain tracks, and light-blocking options that suit your home.',
  },
  {
    id: 'quotation-assistance',
    title: 'Clear Price Quote',
    summary:
      'Once you choose your fabric and we measure your windows, we send a clear, honest quote on WhatsApp before work begins.',
  },
] as const;
