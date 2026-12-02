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
  pricingLabel: string;
  pricingNote: string;
  summary: string;
  description: string;
  whatItIs: string;
  howItWorks: string;
  lightControl: string;
  highlights: string[];
  benefits: string[];
  customizationOptions: string[];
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
    eyebrow: 'Drapery & Sheer Curtains',
    shortTitle: 'Made-to-measure curtains & sheers',
    seoTitle: 'Custom Curtains | Made-to-Measure Drapes & Sheers | Vibrant Decor',
    seoDescription:
      'Custom stitched curtains, blackout and sheer double-layer curtains, and tall staircase curtains fitted at your home by Vibrant Decor.',
    pricingLabel: 'Contact for Price',
    pricingNote: 'Price depends on window width, height, track type, and fabric choice. Request a Quote on WhatsApp or Instagram.',
    summary:
      'Tailor-made curtains stitched to your exact window and ceiling height. Available in single or double-layer blackout and sheer styles.',
    description:
      'Custom curtains give your living room, bedroom, or staircase a warm and finished look. We measure your walls at home, bring fabric samples for you to touch and compare, and stitch them to fit neatly.',
    whatItIs:
      'Soft fabric panels hung from a ceiling track or curtain rod. You can choose light see-through sheer fabric for daytime brightness, thicker blackout fabric for privacy and sleep, or both together.',
    howItWorks:
      'Each curtain glides smoothly along a strong track or rod. With a double-track setup, you can keep the inner sheer closed during the day for soft light, and pull the outer curtain closed at night for full privacy.',
    lightControl: 'Soft filtered daylight with sheers, or full privacy and darkness with blackout lining',
    highlights: [
      'Custom stitched for standard, wide, and tall double-height staircase windows',
      'Option to combine sheer daytime curtains with thick blackout curtains',
      'Smooth ceiling tracks and neat pleats that stay even',
      'Fabric books brought to your home so you check colours in your own room light',
    ],
    benefits: [
      'Keeps strong Kerala afternoon heat out and makes rooms feel cooler',
      'Gives complete privacy at night while letting soft light in during the day',
      'Fits your exact wall and ceiling height with no short or uneven hems',
    ],
    customizationOptions: [
      'Fabric type: Light sheer, linen-textured, dim-out, or full blackout',
      'Pleat styles: Pinch pleat, ripple/wave fold, or simple rod pocket',
      'Track options: Hidden ceiling-cove tracks, regular tracks, or curtain rods',
      'Custom length: Floor-length, windowsill length, or tall double-height drops',
    ],
    suitableRooms: [
      'Living Rooms & Halls',
      'Tall Staircase Windows',
      'Master & Guest Bedrooms',
      'Dining & Balcony Doors',
    ],
    variants: [
      {
        name: 'Double-Layer (Sheer + Blackout)',
        detail: 'Two tracks together so you get soft daylight from the sheer and full privacy at night.',
      },
      {
        name: 'Tall Staircase Curtains',
        detail: 'Extra-long custom curtains stitched cleanly for high staircase and foyer windows.',
      },
      {
        name: 'Pleat & Wave Style Curtains',
        detail: 'Neat, even folds designed to hang cleanly from ceiling coves or tracks.',
      },
    ],
    relatedSlugs: ['roman-blinds', 'zebra-blinds', 'pleated-blinds'],
    faqs: [
      {
        question: 'Can you stitch curtains for tall staircase windows?',
        answer:
          'Yes. We measure tall staircase walls and ceiling heights at your home so the curtains hang evenly from top to floor.',
      },
      {
        question: 'How do I check curtain colours before buying?',
        answer:
          'We bring fabric sample books directly to your home. You can see the colours right beside your wall paint and lights.',
      },
      {
        question: 'How is curtain pricing calculated?',
        answer:
          'Pricing depends on your window size, fabric selection, and track type. Message us on WhatsApp or Instagram to Request a Quote.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I would like to know more and request a quote for Custom Curtains.',
    images: [
      {
        src: curtainsDoubleHeight,
        alt: 'Full-height gold-ochre pleated curtains installed in a tall living room foyer',
        caption: 'Tall gold-ochre pleated curtains fitted from ceiling cove to floor',
      },
      {
        src: curtainsSlateSheer,
        alt: 'Grey curtains paired with cream sheer curtain in a bedroom',
        caption: 'Double-layer grey blackout and cream sheer curtains',
      },
      {
        src: curtainsStaircase,
        alt: 'Long ochre curtains behind a modern glass staircase',
        caption: 'Custom tall curtains for a staircase window',
      },
      {
        src: curtainsBedroomOlive,
        alt: 'Olive-ochre bedroom curtains with white sheer center layer',
        caption: 'Bedroom ceiling-track curtains with sheer layer',
      },
      {
        src: curtainsPleatedCloseup,
        alt: 'Close-up of neat vertical pleats on ochre curtains next to sheer fabric',
        caption: 'Clean curtain pleats and neat floor clearance',
      },
    ],
  },
  {
    id: 'roman-blinds',
    slug: 'roman-blinds',
    name: 'Roman Blinds',
    eyebrow: 'Soft Fold Fabric Blinds',
    shortTitle: 'Neat folding fabric blinds',
    seoTitle: 'Custom Roman Blinds | Tailored Fabric Window Shades | Vibrant Decor',
    seoDescription:
      'Custom Roman Blinds measured and fitted at your home by Vibrant Decor. Soft curtain fabric in a compact window blind.',
    pricingLabel: 'Contact for Price',
    pricingNote: 'Price depends on window size and fabric choice. Request a Quote on WhatsApp or Instagram.',
    summary:
      'Soft fabric blinds that fold up neatly like steps when opened and hang flat when closed. Great for windows above beds or study tables.',
    description:
      'Roman Blinds give you the warm look of a fabric curtain without taking up floor space. They fit cleanly inside or just above your window frame, making rooms look tidy and spacious.',
    whatItIs:
      'A Roman Blind is a flat sheet of stitched curtain fabric with horizontal folds. Instead of sliding sideways like a curtain, it lifts straight up into neat, layered folds.',
    howItWorks:
      'Pull the side chain gently to raise or lower the blind. As it goes up, the fabric folds neatly one panel over another at the top of the window, letting full light in.',
    lightControl: 'Choose light linen fabrics for soft daylight, or lined fabrics to block strong sun',
    highlights: [
      'Folds into neat, even horizontal layers every time you raise it',
      'Fits cleanly inside wooden window frames or just above the wall opening',
      'Leaves the wall and floor below the window completely free',
      'Available in warm cotton, linen-look, and solid woven fabrics',
    ],
    benefits: [
      'Gives the cosy feel of curtains without touching beds, sofas, or kitchen counters',
      'Folds neatly at the top so your window gets maximum daylight when open',
      'Ideal for compact bedrooms and staircase landing windows',
    ],
    customizationOptions: [
      'Fabric choices: Soft linen-look weave, plain solids, or thicker dim-out fabrics',
      'Lining option: Add back lining for better bedroom privacy and heat protection',
      'Fitting style: Inside the window frame or mounted neatly outside the frame',
      'Control side: Pull chain placed on the left or right side as you prefer',
    ],
    suitableRooms: [
      'Bedrooms (Above Headboards)',
      'Staircase Landings',
      'Dining Room Windows',
      'Study & Reading Corners',
    ],
    variants: [
      {
        name: 'Light-Filtering Linen Weave',
        detail: 'Soft textured fabric that cuts harsh glare while keeping the room bright.',
      },
      {
        name: 'Dim-Out Fabric Roman Blind',
        detail: 'Thicker woven fabric that gives strong privacy and blocks afternoon sun.',
      },
    ],
    relatedSlugs: ['curtains', 'zebra-blinds', 'pleated-blinds'],
    faqs: [
      {
        question: 'Are Roman Blinds good for windows behind a bed?',
        answer:
          'Yes. Because they stop at the window sill, Roman Blinds will not get crushed behind your bed headboard.',
      },
      {
        question: 'Can Roman Blinds block harsh afternoon sunlight?',
        answer:
          'Yes. You can pick light fabrics for a soft glow, or thicker dim-out fabrics for bedrooms that get strong sun.',
      },
      {
        question: 'How do I check the price for Roman Blinds?',
        answer:
          'Prices depend on your window width, height, and fabric type. Tap WhatsApp or Instagram DM to Request a Quote.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I would like to know more and request a quote for Roman Blinds.',
    images: [
      {
        src: romanIvory,
        alt: 'Ivory linen-look Roman Blind fitted inside a wooden bedroom window frame',
        caption: 'Ivory linen-weave Roman Blind fitted inside a wooden frame',
      },
      {
        src: romanCaramelMint,
        alt: 'Caramel-brown Roman Blind fitted inside a bedroom window',
        caption: 'Caramel Roman Blind neatly fitted inside the window opening',
      },
      {
        src: romanCaramelWide,
        alt: 'Close view of horizontal folded panels on a caramel Roman Blind',
        caption: 'Clean horizontal stitching and neat folded finish',
      },
    ],
  },
  {
    id: 'zebra-blinds',
    slug: 'zebra-blinds',
    name: 'Zebra Blinds',
    eyebrow: 'Day & Night Striped Blinds',
    shortTitle: 'Two-layer blinds for light & privacy',
    seoTitle: 'Zebra Blinds | Day & Night Window Blinds | Vibrant Decor',
    seoDescription:
      'Custom Zebra Blinds in woodgrain and modern shades by Vibrant Decor. Easy light control, low maintenance, and home sample visits.',
    pricingLabel: 'Contact for Price',
    pricingNote: 'Price depends on window size and fabric series. Request a Quote on WhatsApp or Instagram.',
    summary:
      'Modern blinds with alternating solid and net stripes. Slide the stripes to switch between daylight view and full privacy in seconds.',
    description:
      'Zebra Blinds (also called Day & Night Blinds) are one of the most popular choices for modern Kerala homes. They look sleek, keep rooms dust-free, and match teak wood and modern interiors easily.',
    whatItIs:
      'A Zebra Blind uses two layers of striped fabric—one stripe is solid woven cloth and the next is airy see-through net. Together, they work like a curtain and a sheer in one single blind.',
    howItWorks:
      'Pull the side chain slightly to line up the stripes. When net meets net, sunlight and breeze come in softly. Pull a little more to cover the net with solid fabric for instant privacy—or roll the whole blind up to the top.',
    lightControl: 'Switch easily between soft daylight, partial shade, and full privacy',
    highlights: [
      'Two-in-one blind: works as both a daytime sheer and a night privacy blind',
      'Matching top cover box hides the roller neatly for a clean finish',
      'Wipes clean with a dry cloth or soft brush—very easy to maintain',
      'Fits tightly on single, wide, and L-shaped corner windows',
    ],
    benefits: [
      'No need to buy separate sheer and main curtains for bedrooms or dining rooms',
      'Lets you control sunlight and privacy at any height without rolling all the way up',
      'Woodgrain and neutral colours match Kerala teak woodwork and tiled floors',
    ],
    customizationOptions: [
      'Colours & textures: Woodgrain walnut, warm beige, soft grey, and textured weaves',
      'Light blocking: Standard day-night fabric or darker blackout zebra fabric',
      'Top cassette finish: Matching fabric-wrapped or powder-coated pelmet box',
      'Corner window fitting: Measured accurately so L-shaped corner blinds meet cleanly',
    ],
    suitableRooms: [
      'Bedrooms & Guest Rooms',
      'Dining Areas',
      'L-Shaped Corner Windows',
      'Living Rooms & Study Spaces',
    ],
    variants: [
      {
        name: 'Woodgrain Walnut Zebra Blinds',
        detail: 'Warm wood-toned stripes that match wooden doors, wardrobes, and beds.',
      },
      {
        name: 'Corner Window Zebra Set',
        detail: 'Carefully sized pairs for corner glass windows with clean alignment.',
      },
    ],
    relatedSlugs: ['roller-blinds', 'venetian-blinds', 'roman-blinds'],
    faqs: [
      {
        question: 'Do Zebra Blinds give full privacy at night?',
        answer:
          'Yes. Just pull the chain slightly so the solid fabric strips cover the net strips. No one can see inside from outside.',
      },
      {
        question: 'Can you fit Zebra Blinds on L-shaped corner windows?',
        answer:
          'Yes. We measure both corner sides carefully at your home so the two blinds sit neatly side by side without hitting each other.',
      },
      {
        question: 'How do I clean Zebra Blinds?',
        answer:
          'They do not hold heavy dust like cloth curtains. Simply wipe gently with a dry microfibre cloth or soft duster.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I would like to know more and request a quote for Zebra Blinds.',
    images: [
      {
        src: zebraSunlit,
        alt: 'Walnut Zebra Blind installed inside a wooden window frame with warm sunlight',
        caption: 'Walnut Zebra Blind filtering warm afternoon sunlight',
      },
      {
        src: zebraLiving,
        alt: 'Walnut Zebra Blind with matching top cover in a bright modern room',
        caption: 'Clean top cover box and neat bottom bar finish',
      },
      {
        src: zebraBedroom,
        alt: 'Woodgrain Zebra Blind installed above a bedroom bed headboard',
        caption: 'Space-saving Zebra Blind fitted above a bed',
      },
      {
        src: zebraCorner,
        alt: 'Matching walnut Zebra Blinds fitted across a corner bedroom window',
        caption: 'Matching Zebra Blinds on a corner and main bedroom window',
      },
    ],
  },
  {
    id: 'roller-blinds',
    slug: 'roller-blinds',
    name: 'Roller Blinds',
    eyebrow: 'Simple Single-Sheet Blinds',
    shortTitle: 'Clean, easy-to-wipe roll-up blinds',
    seoTitle: 'Roller Blinds | Sunscreen & Blackout Window Blinds | Vibrant Decor',
    seoDescription:
      'Custom Sunscreen, Translucent, and Blackout Roller Blinds by Vibrant Decor. Clean look, blocks heat and glare, easy to wipe.',
    pricingLabel: 'Contact for Price',
    pricingNote: 'Price depends on window size and fabric (Sunscreen, Translucent, or Blackout). Request a Quote.',
    summary:
      'A neat, single sheet of fabric that rolls up neatly onto a slim top tube. Best for cutting heat, kitchen windows, balconies, and offices.',
    description:
      'Roller Blinds are the simplest and cleanest window blind option. They roll up completely out of the way when you want an open view, and pull down smoothly to block strong sun or give privacy.',
    whatItIs:
      'A Roller Blind is one smooth sheet of sturdy fabric attached to a strong aluminium roller at the top. Unlike pleated curtains, it stays completely flat against the window.',
    howItWorks:
      'Pull the side bead chain to roll the fabric down to any height you want, or roll it all the way up into a neat roll at the top. It takes almost zero space around the window.',
    lightControl: 'Choose Sunscreen (blocks heat, keeps outside view), Light-Filtering, or Blackout',
    highlights: [
      'Takes very little space—no hanging cloth around the window sides',
      'Available in Sunscreen mesh, Light-Filtering, and 100% Blackout fabrics',
      'Strong aluminium roller tube with smooth chain movement',
      'Easy to wipe clean—great for kitchens and dusty roadside windows',
    ],
    benefits: [
      'Cuts harsh afternoon heat and TV/laptop screen glare without making the room dark',
      'Does not trap cooking steam or kitchen dust like cloth curtains',
      'Simple, neat look that suits modern apartments, work areas, and balconies',
    ],
    customizationOptions: [
      'Fabric types: Sunscreen (see-through weave), Translucent (soft glow), or Blackout (full dark)',
      'Colours: Clean whites, creams, greys, browns, and textured shades',
      'Top finish: Open roller tube or neat covered cassette box',
      'Custom sizing: Cut to your exact window size to reduce side light gaps',
    ],
    suitableRooms: [
      'Kitchens & Utility Areas',
      'Home Offices & Study Rooms',
      'Balcony & Corridor Windows',
      'Simple Modern Bedrooms',
    ],
    variants: [
      {
        name: 'Sunscreen Roller Blinds',
        detail: 'Fine mesh fabric that blocks heat and UV rays while letting you see outside during the day.',
      },
      {
        name: 'Blackout Roller Blinds',
        detail: 'Thick coated fabric that blocks outside light completely for better sleep or TV rooms.',
      },
      {
        name: 'Translucent Roller Blinds',
        detail: 'Gives daytime privacy while letting soft natural light brighten the room.',
      },
    ],
    relatedSlugs: ['zebra-blinds', 'venetian-blinds', 'pleated-blinds'],
    faqs: [
      {
        question: 'What is the difference between Sunscreen and Blackout Roller Blinds?',
        answer:
          'Sunscreen blinds cut heat and glare while still letting you look outside during the day. Blackout blinds block light completely and give full privacy day and night.',
      },
      {
        question: 'Are Roller Blinds good for Kerala kitchens?',
        answer:
          'Yes. They sit flat against the window, do not catch wind near stoves, and wipe clean easily with a damp cloth.',
      },
      {
        question: 'Can I see Roller Blind shade samples before ordering?',
        answer:
          'Yes. Message us on WhatsApp or Instagram and we will bring sunscreen, translucent, and blackout shade cards to your home.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I would like to know more and request a quote for Roller Blinds.',
    images: [],
    diagramKind: 'roller',
  },
  {
    id: 'venetian-blinds',
    slug: 'venetian-blinds',
    name: 'Venetian Blinds',
    eyebrow: 'Tilting Slat Blinds',
    shortTitle: 'Tiltable slats for air & sunlight control',
    seoTitle: 'Venetian Blinds | Wooden-Look & Aluminium Slats | Vibrant Decor',
    seoDescription:
      'Custom Wooden-look and Aluminium Venetian Blinds by Vibrant Decor. Angle sunlight and enjoy fresh air with full privacy.',
    pricingLabel: 'Contact for Price',
    pricingNote: 'Price depends on window size and slat material (Aluminium or Wood-look). Request a Quote.',
    summary:
      'Classic horizontal slats that tilt open or shut. Enjoy fresh breeze through open windows while blocking direct sun and outside view.',
    description:
      'Venetian Blinds are made of neat horizontal strips (slats) stacked one below another. They are ideal for Kerala homes because you can tilt the slats to let cool air in while keeping harsh sunlight and neighbours’ view out.',
    whatItIs:
      'A Venetian Blind is made of horizontal slats—in sleek aluminium or warm wood-look finish—held together by thin cords so every slat tilts together.',
    howItWorks:
      'Twist the tilt wand to angle the slats up, down, or flat shut. Pull the lift cord when you want to stack the slats neatly to the top of the window.',
    lightControl: 'Tilt slats to bounce sunlight, let fresh breeze in, or close flat for privacy',
    highlights: [
      'Tilt slats to control light direction without lifting the blind',
      'Lets air flow through open windows while keeping your room private',
      'Available in rust-free aluminium or warm wood-tone finishes',
      'Strong top rail and weighted bottom bar keep slats straight and level',
    ],
    benefits: [
      'Great for Kerala weather where cross-ventilation and fresh air matter',
      'Stops harsh glare on computer screens in study rooms and home offices',
      'Very easy to dust or wipe clean slat by slat',
    ],
    customizationOptions: [
      'Material: Slim aluminium slats (moisture-safe) or warm wood-look slats',
      'Colours: Matte whites, greys, metallic tones, and rich wood shades',
      'Slat alignment: Custom width and height measured to fit inside or outside your frame',
      'Controls: Smooth tilt wand and lift cord placed on your preferred side',
    ],
    suitableRooms: [
      'Home Offices & Study Rooms',
      'Kitchens & Work Areas',
      'Living & Dining Side Windows',
      'Bathrooms & Humid Rooms (Aluminium)',
    ],
    variants: [
      {
        name: 'Wood-Look Venetian Blinds',
        detail: 'Warm timber-style slats that pair naturally with wooden furniture and doors.',
      },
      {
        name: 'Aluminium Venetian Blinds',
        detail: 'Light, moisture-resistant slats ideal for kitchens, bathrooms, and workrooms.',
      },
    ],
    relatedSlugs: ['roller-blinds', 'zebra-blinds', 'pleated-blinds'],
    faqs: [
      {
        question: 'Can air come through Venetian Blinds when they are lowered?',
        answer:
          'Yes. Just tilt the slats slightly open and fresh air passes right through while blocking direct sunlight and outside views.',
      },
      {
        question: 'Are Aluminium Venetian Blinds safe for kitchens and humid areas?',
        answer:
          'Yes. Aluminium slats handle Kerala monsoon humidity and kitchen steam easily without warping or peeling.',
      },
      {
        question: 'How do I get a price for Venetian Blinds?',
        answer:
          'Prices depend on your window measurements and slat finish. Message us on WhatsApp or Instagram to Request a Quote.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I would like to know more and request a quote for Venetian Blinds.',
    images: [],
    diagramKind: 'venetian',
  },
  {
    id: 'pleated-blinds',
    slug: 'pleated-blinds',
    name: 'Pleated Blinds',
    eyebrow: 'Slim Accordion-Fold Blinds',
    shortTitle: 'Ultra-slim folding shades for tight spaces',
    seoTitle: 'Pleated Blinds | Slim Accordion Window Shades | Vibrant Decor',
    seoDescription:
      'Custom Pleated Blinds by Vibrant Decor. Slim folding blinds for narrow frames, glass doors, and modern windows.',
    pricingLabel: 'Contact for Price',
    pricingNote: 'Price depends on window size and fabric choice. Request a Quote on WhatsApp or Instagram.',
    summary:
      'Crisp zigzag-folded fabric blinds that fold up into a super-thin stack at the top. Perfect for narrow frames, glass doors, and tight window gaps.',
    description:
      'Pleated Blinds sit very close to the glass and fold up like a neat paper fan when raised. They are a smart solution for narrow staircase windows, glass doors, or windows with handles where thicker blinds will not fit.',
    whatItIs:
      'A Pleated Blind is made from crisp fabric folded into neat zigzag pleats. It looks softer than a flat roller blind and takes much less space than a Roman blind.',
    howItWorks:
      'Lift or lower the blind smoothly using the cord or handle. When open, the zigzag pleats press together into a thin strip at the top so your full glass view stays clear.',
    lightControl: 'Gentle filtered daylight or thicker privacy fabrics in a slim design',
    highlights: [
      'Folds into an extra-thin stack at the top so the window glass stays open',
      'Slim top bar fits shallow window frames, glass doors, and narrow side windows',
      'Crisp zigzag pleats hold their neat shape at every height',
      'Light and smooth to raise and lower every day',
    ],
    benefits: [
      'Fits tight window frames and door panels where normal blinds feel too bulky',
      'Turns harsh sunlight into a soft, comfortable glow across the room',
      'Neat modern texture that pairs well with side curtains too',
    ],
    customizationOptions: [
      'Fabric opacity: Soft light-filtering fabric or denser privacy dim-out fabric',
      'Colour palette: Warm whites, creams, soft beige, and modern grey tones',
      'Slim frame fitting: Custom-measured for narrow windows, French doors, and partitions',
      'Operation: Smooth cord lock or neat handle pull depending on window type',
    ],
    suitableRooms: [
      'Narrow Staircase & Passage Windows',
      'Glass Doors & Balcony Doors',
      'Study Nooks & Bay Windows',
      'Modern Bedrooms',
    ],
    variants: [
      {
        name: 'Light-Filtering Pleated Blinds',
        detail: 'Softens bright sunlight into an even, pleasant glow without darkening the room.',
      },
      {
        name: 'Dim-Out Pleated Blinds',
        detail: 'Thicker pleated fabric for stronger daytime shade and evening privacy.',
      },
    ],
    relatedSlugs: ['roman-blinds', 'roller-blinds', 'curtains'],
    faqs: [
      {
        question: 'When should I choose Pleated Blinds instead of Roman or Zebra Blinds?',
        answer:
          'Choose Pleated Blinds for narrow frames, shallow window gaps, or glass doors where a thicker roller box or fabric fold will not fit comfortably.',
      },
      {
        question: 'Do the zigzag pleats lose their shape over time?',
        answer:
          'No. The pleats are heat-set during manufacturing so they keep their crisp accordion fold neatly as you raise and lower the blind.',
      },
      {
        question: 'How do I check which Pleated Blind fits my window?',
        answer:
          'Send a quick photo of your window on WhatsApp or Instagram DM. We will suggest the best fit and share a quote.',
      },
    ],
    whatsappMessage:
      'Hello Vibrant Decor, I would like to know more and request a quote for Pleated Blinds.',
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
