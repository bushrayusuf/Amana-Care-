# Image Credits & Media Slots

## Current Status
No owner-supplied photographs or Design PDF assets were present in the project workspace during build. In accordance with licensing and accuracy rules:
- No images were cropped from PDFs, hotlinked, or invented from external URLs.
- All 15 editorial photo slots currently render deterministic, brand-colour editorial placeholders (`client/src/components/BrandImagePlaceholder.tsx`) at their target aspect ratios to prevent layout shift.
- `client/public/og-image.png` (`1200×630`) and `client/public/favicon.svg` were generated locally for Amana Care.

## Photography Guidelines Before Replacing Placeholders
- Use **only** owner-supplied original photos or images with verified commercial licences (record the source, author, and licence in the table below).
- **Non-medical positioning:** Do **not** use stethoscopes, syringes, hospital gowns, or clinical treatment imagery. Prefer warm, natural everyday scenes (family conversations, tea at home, organizing daily routines, calm local companionship).
- Never label stock models as Amana Care staff or actual families.
- Export optimized **WebP** or **AVIF** assets with explicit `width` and `height` attributes. Keep the Home hero image eagerly loaded (never `loading="lazy"`) and lazy-load below-the-fold images.

## Required Image Slots

| Slot ID | Page & Location | Recommended Filename | Aspect Ratio | Target Size (px) | Source / Licence |
|---|---|---|---|---|---|
| `home-hero` | Home — Hero (right) | `home-hero.webp` | 6:7 (desktop) / 4:3 (mobile) | `720×820` | *Pending client photo* |
| `distance` | Home — The Distance Is Real | `home-distance.webp` | 4:3 | `720×540` | *Pending client photo* |
| `family` | Home — What Is Amana Care? | `home-family.webp` | 4:3 | `720×540` | *Pending client photo* |
| `service-home-visits` | Home — Service 01 (expanded) | `service-01-visits.webp` | 16:10 | `640×400` | *Pending client photo* |
| `service-wellbeing-monitoring` | Home — Service 02 (expanded) | `service-02-wellbeing.webp` | 16:10 | `640×400` | *Pending client photo* |
| `service-medicine-reminders` | Home — Service 03 (expanded) | `service-03-medicines.webp` | 16:10 | `640×400` | *Pending client photo* |
| `service-family-updates` | Home — Service 04 (expanded) | `service-04-updates.webp` | 16:10 | `640×400` | *Pending client photo* |
| `service-doctor-coordination` | Home — Service 05 (expanded) | `service-05-doctor.webp` | 16:10 | `640×400` | *Pending client photo* |
| `service-emergency-coordination` | Home — Service 06 (expanded) | `service-06-emergency.webp` | 16:10 | `640×400` | *Pending client photo* |
| `trust-band` | Home — Plum Stats Band | `home-trust-band.webp` | 4:3 | `720×540` | *Pending client photo* |
| `sample-collection` | Home — Sample Collection | `home-sample-collection.webp` | 4:3 | `720×540` | *Pending client photo* |
| `about-hero` | About — Hero | `about-hero.webp` | 16:10 | `800×500` | *Pending client photo* |
| `about-story` | About — Our Story | `about-story.webp` | 4:3 | `720×540` | *Pending client photo* |
| `about-provides` | About — What Amana Care Provides | `about-provides.webp` | 4:3 | `720×540` | *Pending client photo* |
| `contact-hero` | Contact — Hero | `contact-hero.webp` | 16:10 | `720×450` | *Pending client photo* |
| `og-image` | Open Graph / Twitter share card | `client/public/og-image.png` | 1.91:1 | `1200×630` | Generated locally for Amana Care (2026-11-29) |
