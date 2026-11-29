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
  | 'sample-collection'
  | 'about-hero'
  | 'about-story'
  | 'about-provides'
  | 'contact-hero';

interface SlotVisualSpec {
  width: number;
  height: number;
  aspectClass: string;
  bgClass: string;
  accentClass: string;
  icon: typeof Home;
  caption: string;
}

const SLOT_SPECS: Record<ImageSlotId, SlotVisualSpec> = {
  'home-hero': {
    width: 720,
    height: 820,
    aspectClass: 'aspect-[4/3] lg:aspect-[6/7]',
    bgClass: 'bg-gradient-to-br from-peach via-pink/85 to-lime/70',
    accentClass: 'bg-plum/10 text-plum',
    icon: HeartHandshake,
    caption: 'A reassuring local visit in Aligarh',
  },
  distance: {
    width: 720,
    height: 540,
    aspectClass: 'aspect-[4/3]',
    bgClass: 'bg-gradient-to-br from-peach via-cream to-pink/70',
    accentClass: 'bg-plum/10 text-plum',
    icon: Compass,
    caption: 'Bridging Dubai, London, Toronto & Delhi to Aligarh',
  },
  family: {
    width: 720,
    height: 540,
    aspectClass: 'aspect-[4/3]',
    bgClass: 'bg-gradient-to-br from-lime/80 via-cream to-yellow/65',
    accentClass: 'bg-plum/10 text-plum',
    icon: Sun,
    caption: 'Calm, practical day-to-day support at home',
  },
  'service-home-visits': {
    width: 640,
    height: 400,
    aspectClass: 'aspect-[16/10]',
    bgClass: 'bg-gradient-to-br from-cream via-peach to-pink/60',
    accentClass: 'bg-plum/10 text-plum',
    icon: Home,
    caption: 'Regular home visits',
  },
  'service-wellbeing-monitoring': {
    width: 640,
    height: 400,
    aspectClass: 'aspect-[16/10]',
    bgClass: 'bg-gradient-to-br from-cream via-lime/70 to-yellow/55',
    accentClass: 'bg-plum/10 text-plum',
    icon: ClipboardList,
    caption: 'Basic wellbeing observation',
  },
  'service-medicine-reminders': {
    width: 640,
    height: 400,
    aspectClass: 'aspect-[16/10]',
    bgClass: 'bg-gradient-to-br from-cream via-peach to-yellow/50',
    accentClass: 'bg-plum/10 text-plum',
    icon: CalendarCheck2,
    caption: 'Medicine routine reminders',
  },
  'service-family-updates': {
    width: 640,
    height: 400,
    aspectClass: 'aspect-[16/10]',
    bgClass: 'bg-gradient-to-br from-cream via-lime/65 to-peach/65',
    accentClass: 'bg-plum/10 text-plum',
    icon: MessageCircleHeart,
    caption: 'WhatsApp updates for family',
  },
  'service-doctor-coordination': {
    width: 640,
    height: 400,
    aspectClass: 'aspect-[16/10]',
    bgClass: 'bg-gradient-to-br from-cream via-pink/65 to-peach/70',
    accentClass: 'bg-plum/10 text-plum',
    icon: Sparkles,
    caption: 'Appointment & hospital coordination',
  },
  'service-emergency-coordination': {
    width: 640,
    height: 400,
    aspectClass: 'aspect-[16/10]',
    bgClass: 'bg-gradient-to-br from-cream via-yellow/65 to-peach/70',
    accentClass: 'bg-plum/10 text-plum',
    icon: PhoneCall,
    caption: '24x7 emergency coordination',
  },
  'trust-band': {
    width: 720,
    height: 540,
    aspectClass: 'aspect-[4/3]',
    bgClass: 'bg-gradient-to-br from-pink/90 via-peach to-yellow/75',
    accentClass: 'bg-plum/12 text-plum',
    icon: ShieldCheck,
    caption: 'Verified local team accountability',
  },
  'sample-collection': {
    width: 720,
    height: 540,
    aspectClass: 'aspect-[4/3]',
    bgClass: 'bg-gradient-to-br from-lime/80 via-cream to-peach/75',
    accentClass: 'bg-plum/10 text-plum',
    icon: ClipboardList,
    caption: 'Coordinated lab sample pickup & report delivery',
  },
  'about-hero': {
    width: 800,
    height: 500,
    aspectClass: 'aspect-[16/10]',
    bgClass: 'bg-gradient-to-br from-peach via-pink/80 to-yellow/60',
    accentClass: 'bg-plum/10 text-plum',
    icon: HeartHandshake,
    caption: 'Rooted in Aligarh, supporting families worldwide',
  },
  'about-story': {
    width: 720,
    height: 540,
    aspectClass: 'aspect-[4/3]',
    bgClass: 'bg-gradient-to-br from-peach via-cream to-lime/70',
    accentClass: 'bg-plum/10 text-plum',
    icon: Compass,
    caption: 'A dependable bridge across time zones',
  },
  'about-provides': {
    width: 720,
    height: 540,
    aspectClass: 'aspect-[4/3]',
    bgClass: 'bg-gradient-to-br from-pink/85 via-peach to-yellow/70',
    accentClass: 'bg-plum/10 text-plum',
    icon: Home,
    caption: 'Practical everyday assistance in Aligarh',
  },
  'contact-hero': {
    width: 720,
    height: 450,
    aspectClass: 'aspect-[16/10]',
    bgClass: 'bg-gradient-to-br from-yellow/75 via-peach to-pink/80',
    accentClass: 'bg-plum/10 text-plum',
    icon: MessageCircleHeart,
    caption: 'Personal replies from our local team',
  },
};

interface BrandImagePlaceholderProps {
  slot: ImageSlotId;
  alt: string;
  className?: string;
  /** Set true on hero slots so a subtle bottom scrim keeps overlapping text readable. */
  withHeroScrim?: boolean;
}

/**
 * Brand-colour editorial placeholder at exact slot aspect ratios.
 * Used in place of unverified stock photos until client-licensed originals are supplied
 * (see IMAGE_CREDITS.md for replacement filenames and pixel sizes).
 */
export function BrandImagePlaceholder({
  slot,
  alt,
  className = '',
  withHeroScrim = false,
}: BrandImagePlaceholderProps) {
  const spec = SLOT_SPECS[slot];
  const Icon = spec.icon;

  return (
    <figure
      className={`relative overflow-hidden rounded-[22px] border-2 border-white/80 shadow-soft ${spec.aspectClass} ${spec.bgClass} ${className}`}
      style={{ aspectRatio: `${spec.width} / ${spec.height}` }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, rgba(255,255,255,0.65) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(61,15,47,0.08) 0%, transparent 50%)',
        }}
      />
      <div
        role="img"
        aria-label={alt}
        className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center"
      >
        <span
          className={`mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-plum/15 shadow-xs ${spec.accentClass}`}
          aria-hidden="true"
        >
          <Icon className="h-7 w-7" strokeWidth={1.8} />
        </span>
        <p className="max-w-[24ch] font-[var(--font-display)] text-lg font-medium leading-snug text-plum">
          {spec.caption}
        </p>
        <p className="mt-1.5 text-xs font-medium tracking-wide text-plum-muted">
          Client photo slot · {spec.width}×{spec.height}
        </p>
      </div>
      {withHeroScrim && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-plum/45 to-transparent"
        />
      )}
    </figure>
  );
}
