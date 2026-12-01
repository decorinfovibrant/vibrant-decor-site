import type { ImageMetadata } from 'astro';

import curtainsDoubleHeight from '../assets/images/curtains-double-height-gold-ochre.webp';
import curtainsStaircase from '../assets/images/curtains-staircase-gold-ochre.webp';
import curtainsSlateSheer from '../assets/images/curtains-slate-grey-sheer.webp';
import curtainsBedroomOlive from '../assets/images/curtains-bedroom-olive-sheer.webp';
import curtainsPleatedCloseup from '../assets/images/curtains-pleated-ochre-closeup.webp';

import zebraSunlit from '../assets/images/zebra-blind-walnut-sunlit.webp';
import zebraLiving from '../assets/images/zebra-blind-walnut-living.webp';
import zebraBedroom from '../assets/images/zebra-blind-bedroom-window.webp';
import zebraCorner from '../assets/images/zebra-blind-corner-bedroom.webp';

import romanIvory from '../assets/images/roman-blind-ivory-linen.webp';
import romanCaramelMint from '../assets/images/roman-blind-caramel-mint-room.webp';
import romanCaramelWide from '../assets/images/roman-blind-caramel-wide.webp';

export type ProductSlug =
  | 'curtains'
  | 'roman-blinds'
  | 'zebra-blinds'
  | 'roller-blinds'
  | 'venetian-blinds'
  | 'pleated-blinds';

export interface ProductImage {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductCategory {
  id: ProductSlug;
  slug: ProductSlug;
  name: string;
  eyebrow: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  description: string;
  lightControl: string;
  highlights: string[];
  benefits: string[];
  suitableRooms: string[];
  variants: {
    name: string;
    detail: string;
  }[];
  relatedSlugs: ProductSlug[];
  faqs: ProductFaq[];
  whatsappMessage: string;
  images: ProductImage[];
  diagramKind?: 'roller' | 'venetian' | 'pleated';
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'curtains',
    slug: 'curtains',
    name: 'Custom Curtains',
    eyebrow: 'Drapery & Sheer Systems',
    shortTitle: 'Architectural Drapes & Sheers',
    seoTitle: 'Custom Curtains in Malappuram, Kozhikode & Wayanad | Vibrant Decor',
    seoDescription:
      'Made-to-measure double-layer blackout and sheer curtains, ripple-fold tracks, and tall staircase drapes tailored at your doorstep across Malappuram, Kozhikode, and Wayanad.',
    summary:
      'Floor-to-ceiling pleated, ripple-fold, and double-layer blackout + sheer curtains tailored to your exact ceiling height and window span.',
    description:
      'Designed for contemporary Kerala homes, our custom curtain systems pair heavy light-blocking or textured main drapes with soft, diffused daytime sheers on concealed ceiling tracks or architectural rods.',
    lightControl: 'Daytime diffusion with optional full-room privacy & blackout layering',
    highlights: [
      'Custom stitched to exact wall-to-wall and double-height ceiling dimensions',
      'Dual-track compatibility for pairing blackout drapes with airy sheers',
      'Clean pleat memory and smooth-gliding concealed ceiling track hardware',
      'Fabric swatches tested directly under your home’s natural & cove lighting',
    ],
    benefits: [
      'Softens room acoustics and visual echo in large living rooms and tiled foyers',
      'Lets you transition smoothly from bright filtered daylight to complete nighttime privacy',
      'Elevates recessed LED ceiling coves with uninterrupted vertical floor-to-floor lines',
    ],
    suitableRooms: [
      'Living Rooms & Lounges',
      'Double-Height Staircase Foyers',
      'Master Bedrooms',
      'Dining & Patio Openings',
    ],
    variants: [
      {
        name: 'Double-Layer Blackout & Sheer',
        detail: 'Independent front drape and rear sheer tracks for flexible day-to-night privacy.',
      },
      {
        name: 'Double-Height Architectural Drapes',
        detail: 'Seamless tall-drop tailoring engineered for staircase lobbies and tall glass facades.',
      },
      {
        name: 'Tailored Pleat & Wave Drapes',
        detail: 'Uniform vertical folds styled for recessed pelmets and warm LED cove ceilings.',
      },
    ],
    relatedSlugs: ['roman-blinds', 'zebra-blinds', 'pleated-blinds'],
    faqs: [
      {
        question: 'Can you tailor curtains for double-height staircase windows?',
        answer:
          'Yes. We measure tall staircase walls and ceiling-recessed tracks on-site across Malappuram, Kozhikode, and Wayanad so drapes hang evenly without gaps.',
      },
      {
        question: 'Can I preview curtain fabrics at home before ordering?',
        answer:
          'Yes. Because Vibrant Decor is 100% online with doorstep consultation, we bring curated drape and sheer swatches directly to your home so you see them beside your wall paint and lighting.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am interested in your Custom Curtains & Sheer systems. Please share fabric options and consultation availability.',
    images: [
      {
        src: curtainsDoubleHeight,
        alt: 'Full-height gold-ochre pleated curtains installed in a double-height foyer with chandelier and cove lighting',
        caption: 'Double-height gold-ochre drapery with recessed ceiling cove lighting',
      },
      {
        src: curtainsSlateSheer,
        alt: 'Slate-grey side curtains paired with a warm cream center sheer layer under architectural ceiling cove light',
        caption: 'Double-layer slate-grey blackout & cream sheer bedroom installation',
      },
      {
        src: curtainsStaircase,
        alt: 'Floor-to-ceiling ochre curtains framing a modern staircase with glass balustrade',
        caption: 'Staircase-view custom drop tailoring',
      },
      {
        src: curtainsBedroomOlive,
        alt: 'Olive-ochre bedroom curtains and white sheer center drape under LED ceiling cove',
        caption: 'Bedroom cove-track blackout & sheer pairing',
      },
      {
        src: curtainsPleatedCloseup,
        alt: 'Close-up of crisp vertical pleats on gold-ochre curtains beside translucent sheer fabric',
        caption: 'Precision pleat alignment and floor clearance finish',
      },
    ],
  },
  {
    id: 'roman-blinds',
    slug: 'roman-blinds',
    name: 'Roman Blinds',
    eyebrow: 'Tailored Fabric Shades',
    shortTitle: 'Soft Fold Fabric Blinds',
    seoTitle: 'Custom Roman Blinds in Kerala | Malappuram, Kozhikode & Wayanad',
    seoDescription:
      'Tailored linen-weave and dim-out Roman Blinds measured and installed at your home across Malappuram, Kozhikode, and Wayanad by Vibrant Decor.',
    summary:
      'Structured horizontal fabric panels that stack into crisp architectural folds when raised and lie flat with tailored warmth when lowered.',
    description:
      'Roman blinds bring the softness of woven upholstery fabric into compact window frames—perfect for bedside windows, stair landings, and accent walls where floor-length curtains are impractical.',
    lightControl: 'Available in translucent linen-weave textures and dim-out fabrics',
    highlights: [
      'Clean horizontal panel stitching for crisp, even folding every time',
      'Fits neatly inside wooden or recessed masonry window frames',
      'Works effortlessly above beds, cabinets, and under-staircase walls',
      'Warm woven tones matched to your wall colour and headboard upholstery',
    ],
    benefits: [
      'Delivers the warm textile appeal of curtains without occupying floor space',
      'Keeps windowsills and bedside tables completely clear and accessible',
      'Stacks neatly at the top of the window to maximize daylight when raised',
    ],
    suitableRooms: [
      'Compact & Master Bedrooms',
      'Staircase Landings',
      'Dining & Kitchen Windows',
      'Study & Reading Nooks',
    ],
    variants: [
      {
        name: 'Linen-Textured Light Filtering',
        detail: 'Airy ivory weave that softens bright daylight while keeping rooms bright.',
      },
      {
        name: 'Tailored Caramel Dim-Out',
        detail: 'Rich solid-weave panels with horizontal dowel channels for crisp privacy.',
      },
    ],
    relatedSlugs: ['curtains', 'zebra-blinds', 'pleated-blinds'],
    faqs: [
      {
        question: 'Are Roman Blinds suitable for windows behind a bed headboard?',
        answer:
          'Yes. Because Roman Blinds fit neatly within or just above the window frame, they clear headboards cleanly without bunching behind furniture.',
      },
      {
        question: 'Can Roman Blinds block harsh afternoon sunlight?',
        answer:
          'Yes. You can choose lighter linen-weave fabrics for diffused brightness or denser dim-out fabrics with lining for bedrooms.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am interested in your Roman Blinds. Please share fabric samples and measurement availability.',
    images: [
      {
        src: romanIvory,
        alt: 'Ivory linen-textured Roman Blind fitted inside a warm wooden bedroom window frame',
        caption: 'Ivory linen-weave Roman Blind inside wooden frame',
      },
      {
        src: romanCaramelMint,
        alt: 'Caramel-brown tailored Roman Blind installed in a recessed bedroom window with mint accent wall',
        caption: 'Flush recessed-frame caramel Roman Blind',
      },
      {
        src: romanCaramelWide,
        alt: 'Close view of crisp horizontal stitched panels on a caramel Roman Blind',
        caption: 'Structured horizontal panel folds and clean edge finish',
      },
    ],
  },
  {
    id: 'zebra-blinds',
    slug: 'zebra-blinds',
    name: 'Zebra Blinds',
    eyebrow: 'Dual-Layer Light Control',
    shortTitle: 'Day & Night Striped Blinds',
    seoTitle: 'Zebra Blinds Kerala | Malappuram, Kozhikode & Wayanad | Vibrant Decor',
    seoDescription:
      'Custom woodgrain and modern Zebra Blinds in Kerala with doorstep swatch consultation and precision installation across Malappuram, Kozhikode, and Wayanad.',
    summary:
      'Alternating sheer and opaque fabric bands that glide past each other so you can shift effortlessly from sunlit glow to full privacy.',
    description:
      'Zebra blinds combine the crisp look of modern window shades with flexible daytime light filtering. Ideal for modern bedrooms, dining rooms, and corner windows where bulky curtains feel heavy.',
    lightControl: 'Adjustable from soft filtered daylight to aligned privacy mode',
    highlights: [
      'Dual-fabric alignment shifts smoothly between open view and privacy',
      'Sleek colour-coordinated top cassette pelmet hides the roller mechanism',
      'Space-saving inside-recess or outside-frame fitting for corner windows',
      'Easy wipe-clean woven polyester textures suited to Kerala’s climate',
    ],
    benefits: [
      'One blind replaces the need for separate sheer and privacy layers on compact windows',
      'Instant light modulation at any height without fully raising the blind',
      'Woodgrain and neutral tones pair naturally with Kerala teak woodwork and modern tiles',
    ],
    suitableRooms: [
      'Bedrooms & Guest Rooms',
      'Dining Areas',
      'Corner & L-Shaped Windows',
      'Home Offices & Study Corners',
    ],
    variants: [
      {
        name: 'Woodgrain Walnut Zebra Blinds',
        detail: 'Warm timber-inspired woven bands that complement teak doors and cabinetry.',
      },
      {
        name: 'Corner-Window Precision Pairs',
        detail: 'Mitred-clearance side-by-side sizing for narrow vertical corner glazing.',
      },
    ],
    relatedSlugs: ['roller-blinds', 'venetian-blinds', 'roman-blinds'],
    faqs: [
      {
        question: 'How do Zebra Blinds provide privacy at night?',
        answer:
          'Pulling the chain gently aligns the solid woven bands over the sheer bands, creating a continuous privacy barrier across the window.',
      },
      {
        question: 'Can Zebra Blinds be fitted on L-shaped corner windows?',
        answer:
          'Yes. We measure corner clearances on-site so adjacent blinds meet cleanly without interfering with each other’s cassettes.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am interested in your Zebra Blinds. Please share fabric shades and consultation details.',
    images: [
      {
        src: zebraSunlit,
        alt: 'Walnut-toned Zebra Blind installed inside a timber alcove window backlit by warm sunlight',
        caption: 'Walnut Zebra Blind filtering warm afternoon sunlight',
      },
      {
        src: zebraLiving,
        alt: 'Installed walnut Zebra Blind with matching pelmet in a minimalist white interior',
        caption: 'Flush cassette pelmet & clean lower-bar finish',
      },
      {
        src: zebraBedroom,
        alt: 'Woodgrain Zebra Blind fitted above a modern upholstered bed headboard',
        caption: 'Space-saving bedside window installation',
      },
      {
        src: zebraCorner,
        alt: 'Matching walnut Zebra Blinds installed across an L-shaped corner bedroom window and main window',
        caption: 'Coordinated corner & main bedroom windows',
      },
    ],
  },
  {
    id: 'roller-blinds',
    slug: 'roller-blinds',
    name: 'Roller Blinds',
    eyebrow: 'Minimalist Window Shades',
    shortTitle: 'Sunscreen & Blackout Rollers',
    seoTitle: 'Roller Blinds Kerala | Sunscreen & Blackout Blinds | Vibrant Decor',
    seoDescription:
      'Custom sunscreen, translucent, and blackout Roller Blinds in Kerala with doorstep swatch consultation across Malappuram, Kozhikode, and Wayanad.',
    summary:
      'Streamlined single-sheet blinds on precision aluminium tubes—ideal for glare reduction, kitchens, balconies, and clean contemporary windows.',
    description:
      'When your priority is uncluttered minimalism, glare control, or moisture-friendly practicality, custom-cut Roller Blinds deliver clean lines and effortless daily operation across translucent, sunscreen, and blackout weaves.',
    lightControl: 'Choose from UV-filtering sunscreen mesh, translucent, or full blackout',
    highlights: [
      'Ultra-minimal footprint with zero fabric bunching around window sills',
      'Available in sunscreen weave (view-through + glare cut), translucent, and blackout',
      'Heavy-duty aluminium roller tube and smooth bead-chain operation',
      'Custom width and drop measured onsite to minimize side light gaps',
    ],
    benefits: [
      'Keeps bright tropical glare and screen reflections off living areas and workspaces',
      'Smooth vertical surface resists dust buildup and wipes clean effortlessly',
      'Clean architectural silhouette suits modern minimalist apartments and villas',
    ],
    suitableRooms: [
      'Kitchens & Utility Spaces',
      'Workspaces & Home Offices',
      'Balcony & Corridor Windows',
      'Minimalist Bedrooms',
    ],
    variants: [
      {
        name: 'Sunscreen Glare-Control',
        detail: 'Reduces harsh afternoon heat and UV glare while preserving outward daylight views.',
      },
      {
        name: 'Blackout Roller System',
        detail: 'Opaque coated backing engineered for restful daytime sleep and media rooms.',
      },
      {
        name: 'Translucent Privacy Rollers',
        detail: 'Diffuses natural sunlight softly into kitchens, hallways, and living spaces.',
      },
    ],
    relatedSlugs: ['zebra-blinds', 'venetian-blinds', 'pleated-blinds'],
    faqs: [
      {
        question: 'What is the difference between Sunscreen and Blackout Roller Blinds?',
        answer:
          'Sunscreen rollers use a fine perforated weave that cuts glare and heat while letting you see outside during the day; blackout rollers block light completely for bedrooms and media rooms.',
      },
      {
        question: 'Can I view Roller Blind shade cards before ordering?',
        answer:
          'Yes. Message us on WhatsApp and we will bring sunscreen, translucent, and blackout shade swatches directly to your home.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am interested in your Roller Blinds. Please share shade cards and sample options.',
    images: [],
    diagramKind: 'roller',
  },
  {
    id: 'venetian-blinds',
    slug: 'venetian-blinds',
    name: 'Venetian Blinds',
    eyebrow: 'Tilting Slat Precision',
    shortTitle: 'Horizontal Slat Blinds',
    seoTitle: 'Venetian Blinds Kerala | Wooden & Aluminium Slats | Vibrant Decor',
    seoDescription:
      'Custom Venetian Blinds in Kerala with precision tilting slats for flexible light angle control across Malappuram, Kozhikode, and Wayanad.',
    summary:
      'Horizontal tilting slats that let you angle incoming sunlight upward or downward while maintaining natural ventilation and tailored privacy.',
    description:
      'Venetian blinds offer timeless architectural control over light direction. By twisting the tilt wand or pulling the lift cord, you can bounce harsh midday sun toward the ceiling, preserve airflow through open windows, or close slats flat for privacy.',
    lightControl: 'Precision tilt control for directional daylight, airflow, and privacy',
    highlights: [
      'Tilting horizontal slats regulate light angle without raising the blind completely',
      'Allows natural cross-ventilation while screening direct views from outside',
      'Available in sleek aluminium or warm timber-inspired finishes to match interior trim',
      'Custom-sized headrail and weighted bottom rail for balanced horizontal alignment',
    ],
    benefits: [
      'Ideal for Kerala’s tropical climate where airflow through partially open windows matters',
      'Directs natural light deep into study desks and kitchens without harsh glare',
      'Wipes clean quickly slat-by-slat for low everyday upkeep',
    ],
    suitableRooms: [
      'Home Offices & Study Rooms',
      'Kitchens & Utility Windows',
      'Living & Dining Side Windows',
      'Bathrooms & Moisture-Prone Areas (Aluminium)',
    ],
    variants: [
      {
        name: 'Timber-Look & Woodtone Slats',
        detail: 'Warm slatted aesthetic that harmonizes with wooden doors, shelving, and floors.',
      },
      {
        name: 'Slim Aluminium Venetian Slats',
        detail: 'Crisp, moisture-friendly slats well suited to kitchens, studies, and humid spaces.',
      },
    ],
    relatedSlugs: ['roller-blinds', 'zebra-blinds', 'pleated-blinds'],
    faqs: [
      {
        question: 'Are Venetian Blinds good for kitchens and home offices in Kerala?',
        answer:
          'Yes. Aluminium Venetian Blinds handle kitchen humidity easily and wipe clean, while tiltable slats reduce glare on computer screens without making a study feel dark.',
      },
      {
        question: 'Can I still get air circulation with Venetian Blinds lowered?',
        answer:
          'Yes. Angling the slats open lets breeze pass through while blocking direct sun and outside line-of-sight.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am interested in your Venetian Blinds. Please share slat finishes and consultation options.',
    images: [],
    diagramKind: 'venetian',
  },
  {
    id: 'pleated-blinds',
    slug: 'pleated-blinds',
    name: 'Pleated Blinds',
    eyebrow: 'Crisp Architectural Folds',
    shortTitle: 'Compact Accordion Shades',
    seoTitle: 'Pleated Blinds Kerala | Compact Modern Window Shades | Vibrant Decor',
    seoDescription:
      'Custom Pleated Blinds in Kerala offering ultra-slim stacking, gentle light diffusion, and neat window recess fit across Malappuram, Kozhikode, and Wayanad.',
    summary:
      'Crisp accordion-folded fabric shades that compress into a whisper-thin stack when raised—ideal for narrow frames, doors, and contemporary spaces.',
    description:
      'Pleated blinds use crisp, permanently heat-set accordion pleats that hug close to the window glass and fold down into a remarkably small headrail stack when open. They offer soft textile warmth in tight architectural spaces where bulky tracks or deep cassettes will not fit.',
    lightControl: 'Gentle diffused daylight or tighter privacy weaves in a slim profile',
    highlights: [
      'Ultra-compact stack height preserves full glass view when raised',
      'Slim headrail fits shallow window recesses, French doors, and narrow sidelights',
      'Crisp uniform geometric pleats keep a neat tailored appearance at every drop',
      'Lightweight smooth operation across small and medium window spans',
    ],
    benefits: [
      'Perfect for shallow frames or inward-opening window handles with minimal clearance',
      'Softens bright glare evenly across the glass without heavy visual bulk',
      'Clean contemporary texture that complements both minimalist blinds and side curtains',
    ],
    suitableRooms: [
      'Narrow Staircase & Corridor Windows',
      'Glazed Doors & Partition Panels',
      'Study Nooks & Bay Windows',
      'Contemporary Bedrooms',
    ],
    variants: [
      {
        name: 'Light-Filtering Pleated Fabric',
        detail: 'Transforms harsh outdoor glare into a calm, evenly diffused indoor glow.',
      },
      {
        name: 'Dim-Out Pleated Shades',
        detail: 'Denser pleated textile option for stronger visual privacy in bedrooms and lounges.',
      },
    ],
    relatedSlugs: ['roman-blinds', 'roller-blinds', 'curtains'],
    faqs: [
      {
        question: 'Where do Pleated Blinds work better than Roman or Zebra Blinds?',
        answer:
          'Pleated Blinds shine in shallow window recesses, narrow sidelights, and glass door frames because their accordion stack takes up very little depth and height when raised.',
      },
      {
        question: 'How do I check which Pleated Blind fabric suits my window?',
        answer:
          'Message us on WhatsApp with a photo of your window frame and we will recommend compatible pleated fabrics during a doorstep or online consultation.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I am interested in your Pleated Blinds. Please share available textures and consultation details.',
    images: [],
    diagramKind: 'pleated',
  },
];

export function getProductBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: ProductCategory): ProductCategory[] {
  return product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((item): item is ProductCategory => Boolean(item));
}
