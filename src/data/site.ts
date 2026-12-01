export const SITE = {
  name: 'Vibrant Decor',
  tagline: 'Transform Your Windows. Elevate Your Space.',
  description:
    '100% online window furnishings studio offering custom curtains, roman blinds, roller blinds, zebra blinds, venetian blinds, and pleated blinds across Malappuram, Kozhikode, and Wayanad, Kerala.',
  url: import.meta.env.PUBLIC_SITE_URL || 'https://vibrantdecor.online',
  whatsappDisplay: '+91 89435 85755',
  whatsappNumber: '918943585755',
  whatsappBaseUrl: 'https://wa.me/918943585755',
  instagramUrl: 'https://www.instagram.com/vibrant__decor/',
  instagramHandle: '@vibrant__decor',
  serviceAreas: ['Malappuram', 'Kozhikode', 'Wayanad'] as const,
  businessModel: '100% Online · Doorstep Sample Consultation & Custom Fabrication',
  ga4Id: import.meta.env.PUBLIC_GA4_ID || '',
  metaPixelId: import.meta.env.PUBLIC_META_PIXEL_ID || '',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${SITE.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Vibrant Decor, I would like to book an online window-styling consultation and request product options. Please share available dates.';

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', hasDropdown: true },
  { label: 'Services', href: '/services' },
  { label: 'Our Work', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const REGION_LINKS = [
  { label: 'Malappuram', href: '/malappuram' },
  { label: 'Kozhikode', href: '/kozhikode' },
  { label: 'Wayanad', href: '/wayanad' },
] as const;

export const CONFIRMED_SERVICES = [
  {
    id: 'product-consultation',
    title: 'Product Consultation',
    summary:
      'One-on-one WhatsApp and doorstep consultation to review your room lighting, window dimensions, and privacy needs before choosing any blind or drapery style.',
  },
  {
    id: 'selection-assistance',
    title: 'Product Selection Assistance',
    summary:
      'Curated recommendations across Curtains, Roman, Roller, Zebra, Venetian, and Pleated Blinds matched directly to your wall paint, furniture, and glare exposure.',
  },
  {
    id: 'customisation',
    title: 'Customisation & Tailoring',
    summary:
      'Made-to-measure sizing, dual-track sheer layering, cassette finishes, and pleat profiles tailored precisely to standard, corner, and double-height windows.',
  },
  {
    id: 'design-guidance',
    title: 'Design Guidance',
    summary:
      'Practical styling advice on colour harmony, fabric weight, ceiling-cove clearance, and layering sheers with blackout drapes for cohesive interiors.',
  },
  {
    id: 'quotation-assistance',
    title: 'Quotation Assistance',
    summary:
      'Clear, itemised custom estimates prepared from your window measurements and selected fabric or blind series—sent directly on WhatsApp with no hidden store markups.',
  },
] as const;
