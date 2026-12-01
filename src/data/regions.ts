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
      '100% online doorstep consultation for custom curtains, zebra blinds, roman blinds, and roller blinds across Malappuram, Manjeri, Perinthalmanna, Kottakkal, and Tirur.',
    heroEyebrow: 'Service Region · Malappuram District',
    heroTitle: 'Custom Curtains & Window Blinds Delivered Across Malappuram',
    heroSummary:
      'Skip highway showroom trips. Vibrant Decor brings curated curtain fabrics and blind shade cards straight to your home in Malappuram for accurate window measurements and installation.',
    townsCovered: [
      'Malappuram Town',
      'Manjeri',
      'Perinthalmanna',
      'Kottakkal',
      'Tirur',
      'Kondotty',
      'Nilambur',
    ],
    localContextHeading: 'Tailored for Malappuram’s Contemporary Homes & Double-Height Foyers',
    localContextParagraphs: [
      'Modern residences across Malappuram frequently feature generous staircase foyers, tall living-room glazing, and recessed LED ceiling coves. Ready-made curtains rarely fit these architectural drops cleanly.',
      'During our doorstep visit, we match drape fabrics, sheer opacity, and blind finishes directly against your interior wall paint, flooring, and warm evening lighting—ensuring proportions look intentional before stitching begins.',
    ],
    recommendedSystems: [
      {
        title: 'Double-Height & Cove-Track Curtains',
        reason: 'Seamless tall-drop tailoring with concealed ceiling tracks for living rooms and staircase lobbies.',
        href: '/products/curtains',
      },
      {
        title: 'Woodgrain Zebra Blinds',
        reason: 'Complements warm teak doors and cabinetry while filtering intense afternoon sun.',
        href: '/products/zebra-blinds',
      },
      {
        title: 'Tailored Roman Blinds',
        reason: 'Clean recessed-frame fit for bedside and staircase landing windows.',
        href: '/products/roman-blinds',
      },
    ],
    faqs: [
      {
        question: 'Do you have a physical showroom in Malappuram?',
        answer:
          'Vibrant Decor operates 100% online. Instead of a showroom, our specialist brings fabric books and blind sample cards directly to your home anywhere in Malappuram district.',
      },
      {
        question: 'How do I book a window measurement visit in Malappuram?',
        answer:
          'Message us on WhatsApp at +91 89435 85755 with your town name and window photos or approximate count. We coordinate a convenient doorstep slot for sample review and precise measurement.',
      },
      {
        question: 'Can you tailor curtains for double-height staircase windows?',
        answer:
          'Yes. We measure tall staircase walls and ceiling-recessed tracks on-site so your drapes hang evenly from ceiling cove to floor level.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am looking for curtains/blinds in Malappuram. Please share consultation availability.',
  },
  {
    slug: 'kozhikode',
    name: 'Kozhikode',
    seoTitle: 'Custom Curtains, Zebra & Roller Blinds in Kozhikode | Vibrant Decor',
    seoDescription:
      'Doorstep sample consultation and installation for curtains, zebra blinds, roman blinds, and roller blinds in Kozhikode (Calicut), Koduvally, Koyilandy, and Feroke.',
    heroEyebrow: 'Service Region · Kozhikode District',
    heroTitle: 'Curtains & Window Blinds Styled in Your Kozhikode Home',
    heroSummary:
      'Avoid Calicut showroom traffic and parking hassles. Preview curated curtain textures and blind swatches directly beside your windows anywhere in Kozhikode district.',
    townsCovered: [
      'Kozhikode City',
      'Thondayad & Chevayur',
      'Koduvally',
      'Koyilandy',
      'Feroke',
      'Ramanattukara',
      'Vadakara',
    ],
    localContextHeading: 'Coastal Light, Afternoon Glare & Effortless Everyday Maintenance',
    localContextParagraphs: [
      'From coastal apartments near Calicut beach to contemporary villas around Thondayad, Koduvally, and Feroke, Kozhikode interiors balance bright tropical glare with humid monsoon air.',
      'Our doorstep consultation helps you pair breathable daytime sheers with effective blackout layers or easy-wipe Zebra and Roller Blinds—testing real light transmission right at your window before you decide.',
    ],
    recommendedSystems: [
      {
        title: 'Double-Layer Blackout & Sheer Curtains',
        reason: 'Softens harsh coastal daylight while giving full bedroom privacy after dusk.',
        href: '/products/curtains',
      },
      {
        title: 'Sunscreen & Blackout Roller Blinds',
        reason: 'Minimal, wipe-friendly shades ideal for west-facing balconies, kitchens, and home offices.',
        href: '/products/roller-blinds',
      },
      {
        title: 'Zebra Blinds for Corner Windows',
        reason: 'Precision dual-layer control for modern bedroom and dining glazing.',
        href: '/products/zebra-blinds',
      },
    ],
    faqs: [
      {
        question: 'Which areas of Kozhikode do you cover?',
        answer:
          'We serve Kozhikode city as well as surrounding towns including Koduvally, Koyilandy, Feroke, Ramanattukara, and Vadakara via scheduled doorstep visits.',
      },
      {
        question: 'Why choose an online doorstep consultation instead of visiting a shop in Calicut?',
        answer:
          'Fabric shades look completely different under showroom spotlights versus your own room’s daylight and cove LEDs. Seeing samples against your actual wall paint saves time and prevents colour mismatches.',
      },
      {
        question: 'Do you handle both measurement and final installation?',
        answer:
          'Yes. Every order includes on-site window measurement, custom fabrication, hardware supply, and clean final installation.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am looking for curtains/blinds in Kozhikode. Please share consultation availability.',
  },
  {
    slug: 'wayanad',
    name: 'Wayanad',
    seoTitle: 'Curtains, Roman & Zebra Blinds in Wayanad | Vibrant Decor',
    seoDescription:
      '100% online doorstep consultation for custom curtains, roman blinds, zebra blinds, and roller blinds in Wayanad — Kalpetta, Sulthan Bathery, Mananthavady, and Vythiri.',
    heroEyebrow: 'Service Region · Wayanad District',
    heroTitle: 'Warm Drapery & Tailored Window Blinds for Wayanad Homes',
    heroSummary:
      'From private hill residences to boutique homestays across Kalpetta, Sulthan Bathery, and Mananthavady, Vibrant Decor brings sample books and precision installation to Wayanad.',
    townsCovered: [
      'Kalpetta',
      'Sulthan Bathery',
      'Mananthavady',
      'Vythiri',
      'Meppadi',
      'Pulpally',
      'Meenangadi',
    ],
    localContextHeading: 'Designed for Misty Mornings, Villa Views & Cozy Bedroom Warmth',
    localContextParagraphs: [
      'Wayanad’s cooler highland climate and heavy monsoon rains call for window treatments that preserve scenic views during misty mornings while adding cosy acoustic and visual warmth at night.',
      'Instead of transporting fragile swatches back and forth down the ghat road, Vibrant Decor coordinates doorstep visits across Wayanad so homeowners and hospitality hosts can select fabrics in natural mountain light.',
    ],
    recommendedSystems: [
      {
        title: 'Roman Blinds for Bedrooms & Cabins',
        reason: 'Tactile woven panels add warmth inside wooden and recessed masonry window frames.',
        href: '/products/roman-blinds',
      },
      {
        title: 'Sheer & Heavy Drape Layering',
        reason: 'Frames lush outdoor greenery softly by day and seals in bedroom privacy at night.',
        href: '/products/curtains',
      },
      {
        title: 'Easy-Clean Zebra & Roller Blinds',
        reason: 'Low-maintenance window shading suited to humid rainy seasons and guest rooms.',
        href: '/products/zebra-blinds',
      },
    ],
    faqs: [
      {
        question: 'Does Vibrant Decor travel across Wayanad for measurements and fitting?',
        answer:
          'Yes. We schedule doorstep visits across Kalpetta, Sulthan Bathery, Mananthavady, Vythiri, Meppadi, and nearby towns for both private homes and boutique stays.',
      },
      {
        question: 'What blinds work best for Wayanad’s monsoon humidity?',
        answer:
          'Coated polyester Zebra Blinds and Roller Blinds wipe clean easily and hold their alignment well, while lined drapes and Roman Blinds add inviting warmth to bedrooms.',
      },
      {
        question: 'How can I start an enquiry from Wayanad?',
        answer:
          'Tap our WhatsApp button or send a quick message to +91 89435 85755 with your location in Wayanad and the rooms you are furnishing.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am looking for curtains/blinds in Wayanad. Please share consultation availability.',
  },
];

export function getRegionBySlug(slug: RegionGuide['slug']): RegionGuide {
  const found = REGION_GUIDES.find((r) => r.slug === slug);
  if (!found) {
    throw new Error(`Unknown region: ${slug}`);
  }
  return found;
}
