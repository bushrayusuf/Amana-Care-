# Image Credits & Media Slots

## Current Status
All **14 editorial image slots** across Home, About, and Contact are populated with client-supplied photographs (`client/src/assets/images/`), optimized as WebP alongside original JPEG fallbacks, with the Home Sample Collection section removed as requested. Split-panel images were cleanly cropped (excluding divider lines and excluding blood-draw imagery). Where slots share a scene (`home-hero` / `service-home-visits`, `home-distance` / `about-story`, `contact-hero` / `service-doctor-coordination` / `service-emergency-coordination`), photos are matched by context so zero placeholder boxes remain.

- Usage rights approved under Confirmation Item 11 (`confirmations.imageRightsAndLogo = true`).
- `loading="eager"` and `fetchPriority="high"` are applied to all hero slots (`home-hero`, `about-hero`, `contact-hero`); all below-the-fold slots use `loading="lazy"`.
- `client/public/og-image.png` (`1200×630`) and `client/public/favicon.svg` were generated locally for Amana Care.

## Integrated Image Inventory

| Slot ID | Page & Location | Asset Base | Aspect Ratio | Size (px) | Notes |
|---|---|---|---|---|---|
| `home-hero` | Home — Hero | `home-hero` | 16:9 | `1024×572` | Eager load (`high`) |
| `distance` | Home — The Distance Is Real | `home-distance` | 16:9 | `1024×576` | Video call scene |
| `family` | Home — What Is Amana Care? | `home-family` | 16:9 | `1024×572` | Living room family + attendant |
| `service-home-visits` | Home — Service 01 (expanded) | `home-hero` | 16:9 | `1024×572` | Shared home visit scene |
| `service-wellbeing-monitoring` | Home — Service 02 (expanded) | `service-wellbeing` | 16:9 | `1024×576` | Digital BP check scene |
| `service-medicine-reminders` | Home — Service 03 (expanded) | `about-hero` | 16:9 | `1024×572` | Shared organizer handover |
| `service-family-updates` | Home — Service 04 (expanded) | `service-updates` | 16:9 | `947×507` | Cropped bottom panel (tablet update) |
| `service-doctor-coordination` | Home — Service 05 (expanded) | `contact-hero` | 16:9 | `1024×572` | Coordination team scene |
| `service-emergency-coordination` | Home — Service 06 (expanded) | `contact-hero` | 16:9 | `1024×572` | Coordination desk phone/headset |
| `trust-band` | Home — Plum Stats Band | `coordination-desk` | 508:576 | `508×576` | Cropped left panel (daily visit checklist) |
| `about-hero` | About — Hero | `about-hero` | 16:9 | `1024×572` | Eager load (`high`) |
| `about-story` | About — Our Story | `home-distance` | 16:9 | `1024×576` | Shared across-time-zones video call |
| `about-provides` | About — What Amana Care Provides | `trust-visit` | 16:9 | `1024×572` | Living room check-in with parents |
| `contact-hero` | Contact — Hero | `contact-hero` | 16:9 | `1024×572` | Eager load (`high`) |
| `og-image` | Open Graph / Twitter share card | `client/public/og-image.png` | 1.91:1 | `1200×630` | Generated locally for Amana Care |
