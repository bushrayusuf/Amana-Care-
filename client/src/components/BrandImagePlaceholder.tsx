import {
  CalendarCheck2,
  ClipboardList,
  Compass,
  HeartHandshake,
  Home,
  MessageCircleHeart,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import aboutHeroJpg from '../assets/images/about-hero.jpg';
import aboutHeroWebp from '../assets/images/about-hero.webp';
import contactHeroJpg from '../assets/images/contact-hero.jpg';
import contactHeroWebp from '../assets/images/contact-hero.webp';
import coordinationDeskJpg from '../assets/images/coordination-desk.jpg';
import coordinationDeskWebp from '../assets/images/coordination-desk.webp';
import homeDistanceJpg from '../assets/images/home-distance.jpg';
import homeDistanceWebp from '../assets/images/home-distance.webp';
import homeFamilyJpg from '../assets/images/home-family.jpg';
import homeFamilyWebp from '../assets/images/home-family.webp';
import homeHeroJpg from '../assets/images/home-hero.jpg';
import homeHeroWebp from '../assets/images/home-hero.webp';
import serviceUpdatesJpg from '../assets/images/service-updates.jpg';
import serviceUpdatesWebp from '../assets/images/service-updates.webp';
import serviceWellbeingJpg from '../assets/images/service-wellbeing.jpg';
import serviceWellbeingWebp from '../assets/images/service-wellbeing.webp';
import trustVisitJpg from '../assets/images/trust-visit.jpg';
import trustVisitWebp from '../assets/images/trust-visit.webp';

export type ImageSlotId =
  | 'home-hero'
  | 'distance'
  | 'family'
  | 'service-home-visits'
  | 'service-wellbeing-monitoring'
  | 'service-medicine-reminders'
  | 'service-family-updates'
  | 'service-doctor-coordination'
  | 'service-emergency-coordination'
  | 'trust-band'
  | 'about-hero'
  | 'about-story'
  | 'about-provides'
  | 'contact-hero';

interface SuppliedPhotoSpec {
  webpSrc: string;
  fallbackSrc: string;
  width: number;
  height: number;
  aspectClass: string;
  objectPosition: string;
  priority: 'hero' | 'lazy';
}

const PHOTOS = {
  homeHero: {
    webpSrc: homeHeroWebp,
    fallbackSrc: homeHeroJpg,
    width: 1024,
    height: 572,
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'object-center',
  },
  homeDistance: {
    webpSrc: homeDistanceWebp,
    fallbackSrc: homeDistanceJpg,
    width: 1024,
    height: 576,
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'object-center',
  },
  homeFamily: {
    webpSrc: homeFamilyWebp,
    fallbackSrc: homeFamilyJpg,
    width: 1024,
    height: 572,
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'object-center',
  },
  serviceWellbeing: {
    webpSrc: serviceWellbeingWebp,
    fallbackSrc: serviceWellbeingJpg,
    width: 1024,
    height: 576,
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'object-center',
  },
  serviceUpdates: {
    webpSrc: serviceUpdatesWebp,
    fallbackSrc: serviceUpdatesJpg,
    width: 947,
    height: 507,
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'object-center',
  },
  coordinationDesk: {
    webpSrc: coordinationDeskWebp,
    fallbackSrc: coordinationDeskJpg,
    width: 508,
    height: 576,
    aspectClass: 'aspect-[508/576]',
    objectPosition: 'object-top',
  },
  trustVisit: {
    webpSrc: trustVisitWebp,
    fallbackSrc: trustVisitJpg,
    width: 1024,
    height: 572,
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'object-center',
  },
  aboutHero: {
    webpSrc: aboutHeroWebp,
    fallbackSrc: aboutHeroJpg,
    width: 1024,
    height: 572,
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'object-center',
  },
  contactHero: {
    webpSrc: contactHeroWebp,
    fallbackSrc: contactHeroJpg,
    width: 1024,
    height: 572,
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'object-center',
  },
} as const;

const SUPPLIED_PHOTOS: Record<ImageSlotId, SuppliedPhotoSpec> = {
  'home-hero': { ...PHOTOS.homeHero, priority: 'hero' },
  distance: { ...PHOTOS.homeDistance, priority: 'lazy' },
  family: { ...PHOTOS.homeFamily, priority: 'lazy' },
  'service-home-visits': { ...PHOTOS.homeHero, priority: 'lazy' },
  'service-wellbeing-monitoring': { ...PHOTOS.serviceWellbeing, priority: 'lazy' },
  'service-medicine-reminders': { ...PHOTOS.aboutHero, priority: 'lazy' },
  'service-family-updates': { ...PHOTOS.serviceUpdates, priority: 'lazy' },
  'service-doctor-coordination': { ...PHOTOS.contactHero, priority: 'lazy' },
  'service-emergency-coordination': { ...PHOTOS.contactHero, priority: 'lazy' },
  'trust-band': { ...PHOTOS.coordinationDesk, priority: 'lazy' },
  'about-hero': { ...PHOTOS.aboutHero, priority: 'hero' },
  'about-story': { ...PHOTOS.homeDistance, priority: 'lazy' },
  'about-provides': { ...PHOTOS.trustVisit, priority: 'lazy' },
  'contact-hero': { ...PHOTOS.contactHero, priority: 'hero' },
};

// Retained as metadata fallback reference for Accessibility / Icon metadata
const SLOT_META: Record<ImageSlotId, { icon: typeof Home; caption: string }> = {
  'home-hero': { icon: HeartHandshake, caption: 'A reassuring local visit in Aligarh' },
  distance: { icon: Compass, caption: 'Bridging Dubai, London, Toronto & Delhi to Aligarh' },
  family: { icon: Sun, caption: 'Calm, practical day-to-day support at home' },
  'service-home-visits': { icon: Home, caption: 'Regular home visits' },
  'service-wellbeing-monitoring': { icon: ClipboardList, caption: 'Basic wellbeing observation' },
  'service-medicine-reminders': { icon: CalendarCheck2, caption: 'Medicine routine reminders' },
  'service-family-updates': { icon: MessageCircleHeart, caption: 'WhatsApp updates for family' },
  'service-doctor-coordination': { icon: Sparkles, caption: 'Appointment & hospital coordination' },
  'service-emergency-coordination': { icon: PhoneCall, caption: '24x7 emergency coordination' },
  'trust-band': { icon: ShieldCheck, caption: 'Verified local team accountability' },
  'about-hero': { icon: HeartHandshake, caption: 'Rooted in Aligarh, supporting families worldwide' },
  'about-story': { icon: Compass, caption: 'A dependable bridge across time zones' },
  'about-provides': { icon: Home, caption: 'Practical everyday assistance in Aligarh' },
  'contact-hero': { icon: MessageCircleHeart, caption: 'Personal replies from our local team' },
};

interface BrandImagePlaceholderProps {
  slot: ImageSlotId;
  alt: string;
  className?: string;
  withHeroScrim?: boolean;
}

/**
 * Renders optimized WebP + JPEG photography for every website image slot with exact
 * intrinsic dimensions, eager priority for hero slots, and lazy loading below the fold.
 */
export function BrandImagePlaceholder({
  slot,
  alt,
  className = '',
}: BrandImagePlaceholderProps) {
  const photo = SUPPLIED_PHOTOS[slot];
  const isHero = photo.priority === 'hero';
  void SLOT_META[slot];

  return (
    <figure
      className={`relative overflow-hidden rounded-[22px] border-2 border-white/85 bg-peach/20 shadow-soft ${photo.aspectClass} ${className}`}
      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
    >
      <picture className="block h-full w-full">
        <source srcSet={photo.webpSrc} type="image/webp" />
        <img
          src={photo.fallbackSrc}
          alt={alt}
          width={photo.width}
          height={photo.height}
          loading={isHero ? 'eager' : 'lazy'}
          decoding={isHero ? 'sync' : 'async'}
          fetchPriority={isHero ? 'high' : 'auto'}
          className={`h-full w-full object-cover ${photo.objectPosition}`}
        />
      </picture>
    </figure>
  );
}
