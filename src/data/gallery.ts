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

export type GalleryCategory = 'curtains' | 'zebra-blinds' | 'roman-blinds';

export interface GalleryPhoto {
  id: string;
  category: GalleryCategory;
  categoryLabel: string;
  title: string;
  space: string;
  image: ImageMetadata;
  alt: string;
  whatsappText: string;
}

export interface GalleryVideo {
  id: string;
  category: GalleryCategory;
  categoryLabel: string;
  title: string;
  description: string;
  videoSrc: string;
  posterSrc: string;
  duration: string;
  whatsappText: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'double-height-foyer-curtains',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Double-Height Foyer Pleated Drapery',
    space: 'Double-Height Living Foyer',
    image: curtainsDoubleHeight,
    alt: 'Floor-to-ceiling gold-ochre pleated curtains framing a double-height foyer with pendant chandelier',
    whatsappText: 'Hello Vibrant Decor, I saw the Double-Height Foyer Pleated Drapery in your gallery and would like similar options.',
  },
  {
    id: 'walnut-sunlit-zebra',
    category: 'zebra-blinds',
    categoryLabel: 'Zebra Blinds',
    title: 'Backlit Walnut Woodgrain Zebra Blind',
    space: 'Built-In Cabinetry Alcove',
    image: zebraSunlit,
    alt: 'Walnut woodgrain Zebra Blind filtering warm afternoon sunlight inside a bespoke cabinetry window alcove',
    whatsappText: 'Hello Vibrant Decor, I would like details on the Walnut Woodgrain Zebra Blind shown in your gallery.',
  },
  {
    id: 'slate-grey-sheer-bedroom',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Slate-Grey & Warm Sheer Double Layer',
    space: 'Contemporary Bedroom',
    image: curtainsSlateSheer,
    alt: 'Slate-grey side drapes paired with warm ivory sheer curtain illuminated by ceiling cove LED',
    whatsappText: 'Hello Vibrant Decor, I am interested in the Slate-Grey & Sheer double-layer curtain setup.',
  },
  {
    id: 'ivory-linen-roman',
    category: 'roman-blinds',
    categoryLabel: 'Roman Blinds',
    title: 'Ivory Linen-Weave Roman Blind',
    space: 'Minimalist Bedroom',
    image: romanIvory,
    alt: 'Ivory linen-textured Roman Blind fitted cleanly inside a warm timber bedroom window frame',
    whatsappText: 'Hello Vibrant Decor, I am interested in the Ivory Linen-Weave Roman Blind from your gallery.',
  },
  {
    id: 'corner-bedroom-zebra',
    category: 'zebra-blinds',
    categoryLabel: 'Zebra Blinds',
    title: 'Corner & Wide-Window Zebra Suite',
    space: 'Master Bedroom',
    image: zebraCorner,
    alt: 'Coordinated walnut Zebra Blinds installed across an L-shaped corner window and wide bedroom window',
    whatsappText: 'Hello Vibrant Decor, I need Zebra Blinds for corner and bedroom windows similar to your installation.',
  },
  {
    id: 'caramel-roman-mint-room',
    category: 'roman-blinds',
    categoryLabel: 'Roman Blinds',
    title: 'Caramel Tailored Roman Blind',
    space: 'Accent-Wall Bedroom',
    image: romanCaramelMint,
    alt: 'Caramel-toned Roman Blind recessed cleanly inside a modern mint-green bedroom wall',
    whatsappText: 'Hello Vibrant Decor, please share details on the Caramel Roman Blind shown in your work.',
  },
  {
    id: 'staircase-ochre-drapes',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Staircase Glass-Balustrade Drapery',
    space: 'Stairwell & Lobby',
    image: curtainsStaircase,
    alt: 'Tall gold-ochre curtains extending behind a modern glass staircase railing',
    whatsappText: 'Hello Vibrant Decor, I have a staircase window and would like custom tall curtain options.',
  },
  {
    id: 'walnut-living-zebra',
    category: 'zebra-blinds',
    categoryLabel: 'Zebra Blinds',
    title: 'Flush-Pelmet Walnut Zebra Blind',
    space: 'Dining & Living Wall',
    image: zebraLiving,
    alt: 'Walnut Zebra Blind mounted with matching top cassette pelmet above marble flooring',
    whatsappText: 'Hello Vibrant Decor, I am interested in Walnut Zebra Blinds with matching top pelmet.',
  },
  {
    id: 'olive-bedroom-cove',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Ceiling-Cove Track Drapery & Sheer',
    space: 'Master Suite',
    image: curtainsBedroomOlive,
    alt: 'Olive-ochre blackout curtains and white sheer center layer tucked neatly into ceiling cove track',
    whatsappText: 'Hello Vibrant Decor, I am looking for ceiling-cove track curtains with sheer layering.',
  },
  {
    id: 'bedside-zebra-installation',
    category: 'zebra-blinds',
    categoryLabel: 'Zebra Blinds',
    title: 'Headboard-Clearance Zebra Blind',
    space: 'Guest Bedroom',
    image: zebraBedroom,
    alt: 'Walnut Zebra Blind installed neatly above a wooden and upholstered bed headboard',
    whatsappText: 'Hello Vibrant Decor, I need blinds for a window right above our bed headboard.',
  },
  {
    id: 'caramel-roman-panel-detail',
    category: 'roman-blinds',
    categoryLabel: 'Roman Blinds',
    title: 'Horizontal-Seam Caramel Roman Shade',
    space: 'Contemporary Residence',
    image: romanCaramelWide,
    alt: 'Close view of crisp horizontal stitched panels on a caramel Roman Blind',
    whatsappText: 'Hello Vibrant Decor, I would like fabric swatches for Caramel Roman Blinds.',
  },
  {
    id: 'pleated-ochre-closeup',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Tailored Pleats & Floor-Kiss Drop',
    space: 'Dining & Living Partition',
    image: curtainsPleatedCloseup,
    alt: 'Close-up of vertical curtain pleats in warm ochre beside soft white sheer drapery',
    whatsappText: 'Hello Vibrant Decor, I would like to enquire about pleated curtains with sheer pairing.',
  },
];

export const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: 'video-curtains-cove',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Ceiling-Track Drapery & Cove Lighting Walkthrough',
    description:
      'On-site installation of concealed ceiling tracks, gold-ochre and slate-grey blackout drapes, and warm daytime sheers.',
    videoSrc: '/videos/curtains-double-layer-cove.mp4',
    posterSrc: '/images/posters/curtains-double-layer-cove.webp',
    duration: '0:16',
    whatsappText: 'Hello Vibrant Decor, I saw your Ceiling-Track Drapery walkthrough video and want a consultation.',
  },
  {
    id: 'video-roman-zebra-dressing',
    category: 'roman-blinds',
    categoryLabel: 'Roman & Zebra Blinds',
    title: 'Multi-Room Roman & Zebra Blinds Installation',
    description:
      'From bracket drilling to finished dressing across staircase, accent-wall, and bedroom windows.',
    videoSrc: '/videos/roman-and-zebra-blinds-dressing.mp4',
    posterSrc: '/images/posters/roman-and-zebra-blinds-dressing.webp',
    duration: '0:18',
    whatsappText: 'Hello Vibrant Decor, I saw your multi-room Roman & Zebra Blinds video and would like a quote.',
  },
  {
    id: 'video-zebra-home-tour',
    category: 'zebra-blinds',
    categoryLabel: 'Zebra Blinds',
    title: 'Full Home Walnut Zebra Blinds Reveal',
    description:
      'Before-and-after transformation of bare windows into coordinated woodgrain Zebra Blinds across bedrooms and dining spaces.',
    videoSrc: '/videos/zebra-blinds-home-installation.mp4',
    posterSrc: '/images/posters/zebra-blinds-home-installation.webp',
    duration: '0:34',
    whatsappText: 'Hello Vibrant Decor, I saw your Full Home Zebra Blinds installation video and want to enquire.',
  },
  {
    id: 'video-roman-ivory',
    category: 'roman-blinds',
    categoryLabel: 'Roman Blinds',
    title: 'Ivory Linen Roman Blind Detail',
    description:
      'Clean inside-frame fitment showing daylight diffusion through a woven ivory Roman shade.',
    videoSrc: '/videos/roman-blind-ivory-bedroom.mp4',
    posterSrc: '/images/posters/roman-blind-ivory-bedroom.webp',
    duration: '0:05',
    whatsappText: 'Hello Vibrant Decor, I like the Ivory Linen Roman Blind video and want sample options.',
  },
  {
    id: 'video-ochre-detail',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Pleated Ochre & Sheer Drape Finish',
    description:
      'Close inspection of uniform vertical pleats and spotlight-lit sheer layering.',
    videoSrc: '/videos/curtains-gold-ochre-detail.mp4',
    posterSrc: '/images/posters/curtains-gold-ochre-detail.webp',
    duration: '0:08',
    whatsappText: 'Hello Vibrant Decor, please share details about the pleated ochre and sheer curtains.',
  },
];
