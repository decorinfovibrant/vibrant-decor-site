export interface RegionGuide {
  slug: 'malappuram' | 'kozhikode' | 'wayanad';
  name: string;
  seoTitle: string;
  seoDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSummary: string;
  townsCovered: string[];
  localContextHeading: string;
  localContextParagraphs: string[];
  recommendedSystems: {
    title: string;
    reason: string;
    href: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  whatsappMessage: string;
}

export const REGION_GUIDES: RegionGuide[] = [
  {
    slug: 'malappuram',
    name: 'Malappuram',
    seoTitle: 'Custom Curtains & Window Blinds in Malappuram | Vibrant Decor',
    seoDescription:
      '100% online home visit for custom curtains, zebra blinds, roman blinds, roller blinds, venetian blinds, and pleated blinds across Malappuram, Manjeri, Perinthalmanna, Kottakkal, and Tirur.',
    heroEyebrow: 'Service Area · Malappuram District',
    heroTitle: 'Custom Curtains & Window Blinds Delivered Across Malappuram',
    heroSummary:
      'No need to drive to a shop. We bring curtain fabrics and blind samples straight to your home in Malappuram, measure your windows, and handle complete fitting.',
    townsCovered: [
      'Malappuram Town',
      'Manjeri',
      'Perinthalmanna',
      'Kottakkal',
      'Tirur',
      'Kondotty',
      'Nilambur',
    ],
    localContextHeading: 'Made for Modern Malappuram Homes & Tall Staircase Windows',
    localContextParagraphs: [
      'Many new homes in Malappuram have tall staircase windows, wide living rooms, and ceiling-cove lights. Ready-made shop curtains rarely fit these sizes cleanly.',
      'During our home visit, we check fabric colours right beside your wall paint, floor tiles, and room lighting. Then we stitch and fit everything to your exact window size.',
    ],
    recommendedSystems: [
      {
        title: 'Custom Curtains & Double-Height Drapes',
        reason: 'Neat ceiling-track curtains tailored for tall staircase windows and living halls.',
        href: '/products/curtains',
      },
      {
        title: 'Woodgrain Zebra Blinds',
        reason: 'Matches warm wooden doors while blocking harsh afternoon sun.',
        href: '/products/zebra-blinds',
      },
      {
        title: 'Tailored Roman Blinds',
        reason: 'Clean fabric folds that fit neatly above beds and on staircase landings.',
        href: '/products/roman-blinds',
      },
    ],
    faqs: [
      {
        question: 'Do you have a showroom in Malappuram?',
        answer:
          'We work 100% online. Instead of a showroom, we bring fabric books and blind sample cards directly to your home anywhere in Malappuram district.',
      },
      {
        question: 'How do I book a home visit in Malappuram?',
        answer:
          'Message us on WhatsApp at +91 89435 85755 or send an Instagram DM to @vibrant__decor with your town name and window photos. We will arrange a convenient visit time.',
      },
      {
        question: 'Can you stitch curtains for double-height staircase windows?',
        answer:
          'Yes. We measure tall staircase walls and ceiling heights on-site so your curtains hang evenly from top to floor.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am looking for curtains or blinds in Malappuram. Please share visit details.',
  },
  {
    slug: 'kozhikode',
    name: 'Kozhikode',
    seoTitle: 'Custom Curtains, Zebra & Roller Blinds in Kozhikode | Vibrant Decor',
    seoDescription:
      'Home sample visits and fitting for curtains, zebra blinds, roman blinds, roller blinds, venetian blinds, and pleated blinds in Kozhikode, Koduvally, Koyilandy, and Feroke.',
    heroEyebrow: 'Service Area · Kozhikode District',
    heroTitle: 'Curtains & Window Blinds Fitted in Your Kozhikode Home',
    heroSummary:
      'Skip city traffic and parking trouble. Check real curtain fabrics and blind samples right beside your windows anywhere in Kozhikode district.',
    townsCovered: [
      'Kozhikode City',
      'Thondayad & Chevayur',
      'Koduvally',
      'Koyilandy',
      'Feroke',
      'Ramanattukara',
      'Vadakara',
    ],
    localContextHeading: 'Smart Choices for Strong Sun, Sea Breeze & Monsoon Humidity',
    localContextParagraphs: [
      'Homes and flats across Kozhikode deal with bright afternoon sun and humid monsoon air. Selecting the right fabric helps keep rooms cool and easy to clean.',
      'During our home visit, we help you test how much light comes through sheer curtains, blackout fabrics, Zebra Blinds, and Roller Blinds right at your own windows.',
    ],
    recommendedSystems: [
      {
        title: 'Double-Layer Blackout & Sheer Curtains',
        reason: 'Gives soft daylight during the day and full bedroom privacy at night.',
        href: '/products/curtains',
      },
      {
        title: 'Sunscreen & Blackout Roller Blinds',
        reason: 'Easy-to-wipe blinds ideal for west-facing balconies, kitchens, and home offices.',
        href: '/products/roller-blinds',
      },
      {
        title: 'Zebra Blinds for Corner Windows',
        reason: 'Simple day-to-night light control for bedrooms and dining areas.',
        href: '/products/zebra-blinds',
      },
    ],
    faqs: [
      {
        question: 'Which areas of Kozhikode do you visit?',
        answer:
          'We serve Kozhikode city and nearby towns including Thondayad, Chevayur, Koduvally, Koyilandy, Feroke, Ramanattukara, and Vadakara.',
      },
      {
        question: 'Why check samples at home instead of a shop?',
        answer:
          'Shop lights make colours look different. Checking fabrics beside your own walls and sunlight helps you pick the exact shade you want.',
      },
      {
        question: 'Do you handle both measurement and fitting?',
        answer:
          'Yes. Every order includes window measurement at your home, custom stitching or making, and clean final fitting.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am looking for curtains or blinds in Kozhikode. Please share visit details.',
  },
  {
    slug: 'wayanad',
    name: 'Wayanad',
    seoTitle: 'Curtains, Roman & Zebra Blinds in Wayanad | Vibrant Decor',
    seoDescription:
      '100% online home visit for custom curtains, roman blinds, zebra blinds, roller blinds, venetian blinds, and pleated blinds in Wayanad — Kalpetta, Sulthan Bathery, Mananthavady, and Vythiri.',
    heroEyebrow: 'Service Area · Wayanad District',
    heroTitle: 'Warm Curtains & Custom Window Blinds for Wayanad Homes',
    heroSummary:
      'Whether it is a family home or a holiday stay in Kalpetta, Sulthan Bathery, or Mananthavady, we bring fabric samples and neat fitting straight to Wayanad.',
    townsCovered: [
      'Kalpetta',
      'Sulthan Bathery',
      'Mananthavady',
      'Vythiri',
      'Meppadi',
      'Pulpally',
      'Meenangadi',
    ],
    localContextHeading: 'Built for Misty Mornings, Heavy Rain & Cosy Rooms',
    localContextParagraphs: [
      'Wayanad’s cool hills and heavy monsoon rains call for curtains and blinds that let you enjoy misty green views by morning and keep bedrooms warm and private at night.',
      'Instead of travelling down the ghat road to visit stores, let us bring the sample books to you in Wayanad so you can choose comfortably in your own home light.',
    ],
    recommendedSystems: [
      {
        title: 'Roman Blinds for Bedrooms & Stays',
        reason: 'Soft woven fabric panels that look warm inside wooden and wall frames.',
        href: '/products/roman-blinds',
      },
      {
        title: 'Sheer & Heavy Curtain Layering',
        reason: 'Lets in soft morning mist light and keeps bedrooms private after dark.',
        href: '/products/curtains',
      },
      {
        title: 'Easy-Clean Zebra & Roller Blinds',
        reason: 'Low-maintenance blinds that wipe clean easily during rainy months.',
        href: '/products/zebra-blinds',
      },
    ],
    faqs: [
      {
        question: 'Do you travel across Wayanad for measurements and fitting?',
        answer:
          'Yes. We schedule home visits across Kalpetta, Sulthan Bathery, Mananthavady, Vythiri, Meppadi, and nearby towns for homes and homestays.',
      },
      {
        question: 'Which blinds work best for Wayanad’s rainy weather?',
        answer:
          'Zebra Blinds, Roller Blinds, and Aluminium Venetian Blinds wipe clean easily in humid weather, while lined curtains and Roman Blinds keep bedrooms cosy.',
      },
      {
        question: 'How do I start an enquiry from Wayanad?',
        answer:
          'Send a WhatsApp message to +91 89435 85755 or an Instagram DM to @vibrant__decor with your town name and the rooms you want to cover.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am looking for curtains or blinds in Wayanad. Please share visit details.',
  },
];

export function getRegionBySlug(slug: RegionGuide['slug']): RegionGuide {
  const found = REGION_GUIDES.find((r) => r.slug === slug);
  if (!found) {
    throw new Error(`Unknown region: ${slug}`);
  }
  return found;
}
