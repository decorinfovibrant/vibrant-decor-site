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
    title: 'Tall Hallway Pleated Curtains',
    space: 'Double-Height Living Room',
    image: curtainsDoubleHeight,
    alt: 'Floor-to-ceiling gold-ochre pleated curtains in a tall living room',
    whatsappText: 'Hello Vibrant Decor, I saw the Tall Hallway Pleated Curtains in your gallery and would like a quote.',
  },
  {
    id: 'walnut-sunlit-zebra',
    category: 'zebra-blinds',
    categoryLabel: 'Zebra Blinds',
    title: 'Warm Walnut Zebra Blind',
    space: 'Wooden Window Frame',
    image: zebraSunlit,
    alt: 'Walnut Zebra Blind filtering warm afternoon sunlight inside a wooden window frame',
    whatsappText: 'Hello Vibrant Decor, I would like details and pricing for the Walnut Zebra Blind in your gallery.',
  },
  {
    id: 'slate-grey-sheer-bedroom',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Grey & Cream Sheer Curtains',
    space: 'Modern Bedroom',
    image: curtainsSlateSheer,
    alt: 'Grey side curtains paired with cream sheer curtain under ceiling cove light',
    whatsappText: 'Hello Vibrant Decor, I am interested in the Grey & Cream Sheer double-layer curtains.',
  },
  {
    id: 'ivory-linen-roman',
    category: 'roman-blinds',
    categoryLabel: 'Roman Blinds',
    title: 'Ivory Linen Roman Blind',
    space: 'Bedroom Window',
    image: romanIvory,
    alt: 'Ivory linen Roman Blind fitted neatly inside a wooden bedroom window frame',
    whatsappText: 'Hello Vibrant Decor, I am interested in the Ivory Linen Roman Blind from your gallery.',
  },
  {
    id: 'corner-bedroom-zebra',
    category: 'zebra-blinds',
    categoryLabel: 'Zebra Blinds',
    title: 'Corner Window Zebra Blinds',
    space: 'Master Bedroom',
    image: zebraCorner,
    alt: 'Matching walnut Zebra Blinds fitted on an L-shaped corner window and wide bedroom window',
    whatsappText: 'Hello Vibrant Decor, I need Zebra Blinds for corner and bedroom windows like this.',
  },
  {
    id: 'caramel-roman-mint-room',
    category: 'roman-blinds',
    categoryLabel: 'Roman Blinds',
    title: 'Caramel Fabric Roman Blind',
    space: 'Bedroom Window',
    image: romanCaramelMint,
    alt: 'Caramel Roman Blind fitted cleanly inside a bedroom window wall',
    whatsappText: 'Hello Vibrant Decor, please share details and pricing on the Caramel Roman Blind.',
  },
  {
    id: 'staircase-ochre-drapes',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Tall Staircase Curtains',
    space: 'Staircase & Lobby',
    image: curtainsStaircase,
    alt: 'Long gold-ochre curtains behind a modern glass staircase railing',
    whatsappText: 'Hello Vibrant Decor, I have a staircase window and would like custom tall curtain options.',
  },
  {
    id: 'walnut-living-zebra',
    category: 'zebra-blinds',
    categoryLabel: 'Zebra Blinds',
    title: 'Walnut Zebra Blind with Top Box',
    space: 'Dining & Living Wall',
    image: zebraLiving,
    alt: 'Walnut Zebra Blind mounted with matching top cover box',
    whatsappText: 'Hello Vibrant Decor, I am interested in Walnut Zebra Blinds with matching top cover.',
  },
  {
    id: 'olive-bedroom-cove',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Ceiling-Cove Curtains & Sheer',
    space: 'Master Bedroom',
    image: curtainsBedroomOlive,
    alt: 'Olive-ochre curtains and white sheer layer fitted neatly into a ceiling cove track',
    whatsappText: 'Hello Vibrant Decor, I am looking for ceiling-cove curtains with a sheer layer.',
  },
  {
    id: 'bedside-zebra-installation',
    category: 'zebra-blinds',
    categoryLabel: 'Zebra Blinds',
    title: 'Above-Bed Zebra Blind',
    space: 'Guest Bedroom',
    image: zebraBedroom,
    alt: 'Walnut Zebra Blind installed neatly above a bedroom bed headboard',
    whatsappText: 'Hello Vibrant Decor, I need blinds for a window right above our bed.',
  },
  {
    id: 'caramel-roman-panel-detail',
    category: 'roman-blinds',
    categoryLabel: 'Roman Blinds',
    title: 'Caramel Roman Fold Detail',
    space: 'Modern Bedroom',
    image: romanCaramelWide,
    alt: 'Close view of neat horizontal folds on a caramel Roman Blind',
    whatsappText: 'Hello Vibrant Decor, I would like fabric samples for Caramel Roman Blinds.',
  },
  {
    id: 'pleated-ochre-closeup',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Neat Pleated Curtain Finish',
    space: 'Living & Dining Area',
    image: curtainsPleatedCloseup,
    alt: 'Close-up of clean curtain pleats in warm ochre next to white sheer fabric',
    whatsappText: 'Hello Vibrant Decor, I would like to enquire about pleated curtains with sheer pairing.',
  },
];

export const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: 'video-curtains-cove',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Ceiling-Track Curtains & Sheer Setup',
    description:
      'Watch how we fit hidden ceiling tracks, thick blackout curtains, and soft daytime sheers.',
    videoSrc: '/videos/curtains-double-layer-cove.mp4',
    posterSrc: '/images/posters/curtains-double-layer-cove.webp',
    duration: '0:16',
    whatsappText: 'Hello Vibrant Decor, I saw your Ceiling-Track Curtains video and want a quote.',
  },
  {
    id: 'video-roman-zebra-dressing',
    category: 'roman-blinds',
    categoryLabel: 'Roman & Zebra Blinds',
    title: 'Multi-Room Roman & Zebra Blinds Fitting',
    description:
      'Step-by-step fitting across staircase, accent-wall, and bedroom windows.',
    videoSrc: '/videos/roman-and-zebra-blinds-dressing.mp4',
    posterSrc: '/images/posters/roman-and-zebra-blinds-dressing.webp',
    duration: '0:18',
    whatsappText: 'Hello Vibrant Decor, I saw your multi-room Roman & Zebra Blinds video and would like a quote.',
  },
  {
    id: 'video-zebra-home-tour',
    category: 'zebra-blinds',
    categoryLabel: 'Zebra Blinds',
    title: 'Full Home Walnut Zebra Blinds Tour',
    description:
      'See bare windows transformed with matching walnut Zebra Blinds in bedrooms and dining spaces.',
    videoSrc: '/videos/zebra-blinds-home-installation.mp4',
    posterSrc: '/images/posters/zebra-blinds-home-installation.webp',
    duration: '0:34',
    whatsappText: 'Hello Vibrant Decor, I saw your Full Home Zebra Blinds video and want to enquire.',
  },
  {
    id: 'video-roman-ivory',
    category: 'roman-blinds',
    categoryLabel: 'Roman Blinds',
    title: 'Ivory Linen Roman Blind Close-Up',
    description:
      'Neat inside-frame fitting showing soft daylight coming through an ivory Roman blind.',
    videoSrc: '/videos/roman-blind-ivory-bedroom.mp4',
    posterSrc: '/images/posters/roman-blind-ivory-bedroom.webp',
    duration: '0:05',
    whatsappText: 'Hello Vibrant Decor, I like the Ivory Linen Roman Blind video and want sample options.',
  },
  {
    id: 'video-ochre-detail',
    category: 'curtains',
    categoryLabel: 'Custom Curtains',
    title: 'Pleated Ochre & Sheer Curtain Detail',
    description:
      'Close look at even vertical curtain pleats and soft sheer layering.',
    videoSrc: '/videos/curtains-gold-ochre-detail.mp4',
    posterSrc: '/images/posters/curtains-gold-ochre-detail.webp',
    duration: '0:08',
    whatsappText: 'Hello Vibrant Decor, please share details about the pleated ochre and sheer curtains.',
  },
];
