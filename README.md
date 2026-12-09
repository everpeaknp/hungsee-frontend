This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The home route entry is `src/app/page.tsx`. Its sections live in `src/components/home/`.

Route entries, layouts, and global styles live in `src/app/`. Page-specific components and their styles live in `src/components/<feature>/`, and reusable UI lives in `src/components/shared/`. Data used across features lives in `src/data/`, and app-wide providers live in `src/providers/`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# monster-gym-frontend

## Marketing SEO configuration

Set these at build time using the verified production and business details:

- `SITE_ORIGIN` is the canonical HTTPS origin, with no path or query. It enables canonical tags, absolute social image URLs, and sitemap entries.
- `NEXT_PUBLIC_GYM_STREET_ADDRESS` and the optional `NEXT_PUBLIC_GYM_POSTAL_CODE` are the confirmed public address in Pokhara, Nepal. The homepage emits ExerciseGym structured data when both the origin and street address are set.
- `NEXT_PUBLIC_GYM_HOURS` is the confirmed public opening-hours text. `NEXT_PUBLIC_GYM_MAP_URL` is the HTTPS directions destination. Both are optional.

Login, registration, booking, member, and admin workflows send `noindex` metadata. Their existing access controls are independent of crawler directives.

## Gym photography and video

[Media migration plan](docs/media-migration.csv) records the previous reference, replacement, crop, loading strategy and any subject mismatch for each section. [Media inventory](docs/media-inventory.csv) maps the 84 camera originals to published derivatives and records measured dimensions, durations, codecs, audio and byte sizes. Each camera original was checked against [the rename manifest](rename-manifest.json).

- **Home** uses responsive training footage and original stills in the hero. Its facilities tiles show the strength floor, indoor turf, cardio equipment and mat work. The community section uses a short original arm-wrestling film and two group photographs. The typographic intro remains disabled.
- **Arena** uses original photos for the sled hero, indoor turf, strength stations, mat work, equipment and group activity. Its full-screen film shows straight-bar calisthenics.
- **Classes** uses responsive hero posters, matching boxing and mat-work media for its training formats, and a group step film for the group experience. The timetable remains sample data.
- **Gallery** uses 49 Gallery derivatives, responsive crops and a lightbox. Sign-in, registration, the footer and social previews use original photographs. The demo admin roster uses initials.
- **Memberships and visits** use text and contact links. The member check-in QR remains a functional image.

Published clips are silent H.264 MP4s with fast-start metadata. The video-first placements have stills for reduced motion, autoplay restrictions and media failures. The classes hero waits briefly for the next clip, then advances with the still if needed.

The tables below record earlier migration and optimization measurements.

| Local photographic media | Before | After |
| --- | ---: | ---: |
| Public MP4 files | 173.41 MB | 11.35 MB |
| Previously referenced hero and Classes MP4s compared with all new clips | 41.73 MB | 11.35 MB |
| Public WebP files | 12.12 MB | 11.32 MB |
| Opening mobile Home clip | 1.65 MB | 0.58 MB |
| Opening Classes clip | 8.60 MB | 0.91 MB |

Sizes are decimal MB. Totals include archived stock copies formerly served from `public/` and exclude the original camera files. At the end of the migration, the production directory contained 12 clips, 12 posters and 49 Gallery derivatives. The follow-up changes below add phone variants. Camera originals remain in their original locations.

### Details to confirm before publication

Confirm current class offerings, trainer names and consent to publish named portraits, pricing, membership inclusions, day access, opening hours and any promotions. Fuel Bar, sauna and ice-bath amenities need confirmation and matching photography before they are featured. The supplied files show boxing, mat work and group conditioning, without establishing a Muay Thai or Vinyasa schedule or a particular interval format.

### Browser and build verification

- Reviewed Chromium screenshots for Home, Arena, Classes and Gallery at 375, 390, 768, 1024, 1366, 1440, 1920 and 2560 px. Reviewed login, registration, member, admin and booking routes at 390 and 1440 px.
- Exercised the Home collage reveals, Arena sticky cards and pinned equipment, all Classes hero states, Lenis desktop wheel scrolling and Gallery lightbox navigation. The Classes hero retained its measured dimensions during slide changes. The marketing entry checks recorded zero cumulative layout shift and no unexpected media, network or console errors.
- Checked reduced motion at 390 px and blocked the Home and Classes video requests to verify that both heroes retain their posters. The Arena clip starts on entry to the film and pauses after scrolling away.
- Cold local Chromium runs at 390 px transferred 1.65 MB before and 0.58 MB after for the opening Home video. The opening Classes video transferred 6.29 MB during the baseline capture and 0.91 MB after migration.
- `npm run build` and `npx tsc --noEmit` passed. `npm run lint` passed with one existing warning for the functional member check-in QR image.

The original profile monogram is saved as [monster-gym-instagram.jpg](assets/brand/monster-gym-instagram.jpg). The wide intro aperture uses the site’s Anton typography. [Monster Gym on Instagram](https://www.instagram.com/monstergymandfitnesshub/?hl=en)

### Targeted media optimization audit

Measured with local production builds in Chromium at 390 × 844 with DPR 2 and 1440 × 900 with DPR 1. Cold runs used fresh browser contexts. Warm runs repeated the same URL in the same context. The observation window was 6.8 seconds from navigation, long enough to capture the next hero slide. The mobile throttle used 150 ms latency, 200 kB/s download and 93.75 kB/s upload over 12 seconds. The intro stays disabled, so both builds were measured from direct hero entry.

Counts include requests satisfied from cache. Transfer uses Chrome's encoded bytes and includes response headers. The total includes the favicon; the media column counts requests Chrome classified as images or video. LCP values are individual local samples and varied across runs.

| Viewport and page | Visit | All requests before → after | All transfer before → after (kB) | Image/video requests before → after | Image/video transfer before → after (kB) | LCP before → after (ms) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 390 Home | cold | 28 → 28 | 2,415 → 1,641 | 5 → 5 | 1,416 → 1,290 | 644 → 832 |
| 390 Home | warm | 36 → 36 | 678 → 26 | 13 → 13 | 1.2 → 0.0 | 112 → 80 |
| 390 Classes | cold | 27 → 27 | 3,444 → 1,676 | 7 → 7 | 2,459 → 1,341 | 220 → 128 |
| 390 Classes | warm | 27 → 27 | 684 → 33 | 7 → 7 | 1.0 → 0.0 | 84 → 80 |
| 390 Arena | cold | 24 → 24 | 1,165 → 515 | 5 → 5 | 186 → 186 | 56 → 72 |
| 390 Gallery | cold | 43 → 43 | 1,603 → 844 | 24 → 24 | 557 → 443 | 60 → 72 |
| 1440 Home | cold | 39 → 38 | 3,690 → 2,882 | 5 → 4 | 2,618 → 2,459 | 112 → 264 |
| 1440 Home | warm | 57 → 57 | 688 → 36 | 23 → 23 | 1.2 → 0.0 | 88 → 92 |
| 1440 Classes | cold | 41 → 41 | 3,571 → 2,921 | 7 → 7 | 2,502 → 2,502 | 136 → 116 |
| 1440 Classes | warm | 41 → 41 | 698 → 46 | 7 → 7 | 1.0 → 0.0 | 92 → 88 |
| 1440 Arena | cold | 38 → 38 | 1,305 → 636 | 4 → 4 | 247 → 227 | 56 → 60 |
| 1440 Gallery | cold | 46 → 46 | 1,526 → 822 | 12 → 12 | 433 → 374 | 68 → 80 |
| 390 Home | slow | 29 → 29 | 2,291 → 1,671 | 6 → 6 | 1,291 → 1,319 | 952 → 1,080 |
| 390 Classes | slow | 28 → 28 | 2,289 → 1,694 | 8 → 8 | 1,303 → 1,358 | 1,816 → 1,496 |

Desktop About deferred its image until scrolling in the observed run, then transferred 67.3 kB at a 1536px candidate. Before, the CSS image transferred 159.1 kB during entry. On the phone the image fell within Chromium's lazy-load distance and still loaded during entry. Transfer was 33.0 kB at an 828px candidate. Desktop retains the fixed crop; mobile uses a centered image that scrolls with the section.

The Gallery's scripted scroll loaded 38 photo requests on the phone and 20 on desktop in both builds. Photo transfer went from 928.5 to 686.6 kB on the phone and from 742.2 to 617.3 kB on desktop. The mosaic accounts for actual grid tracks, gaps and cover cropping. The collage also accounts for its height cap and opening zoom. Its phone anchor moved from an 828px to a 1200px candidate to cover the zoomed crop at DPR 2. The phone collage tile showing a trainer walking through class moved from 640px to 512px. Both retain native lazy loading.

| Arena viewport | DPR | Measured image width (CSS px) | Request candidate before → after (px) |
| --- | ---: | ---: | ---: |
| 375 × 812 | 2 | 323 | 640 → 750 |
| 390 × 844 | 2 | 335 | 750 → 750 |
| 768 × 1024 | 2 | 625 | 1920 → 1280 |
| 1024 × 768 | 1 | 885 | 1080 → 1080 |
| 1366 × 768 | 1 | 1156 | 1200 → 1200 |
| 1440 × 900 | 1 | 1246 | 1920 → 1280 |
| 1440 × 900 | 2 | 1246 | 3840 → 3840 |
| 1920 × 1080 | 1 | 1664 | 1920 → 1920 |
| 2560 × 1440 | 1 | 2220 | 3840 → 3840 |

Arena measures the image box after pinning, including its overscan. A sampled 1280px response decoded at 1280 × 854. At 1440 with DPR 2, the sampled responses were capped by the existing 2200px landscape and 1467px portrait sources even when Chromium selected a 3840px candidate.

| Favicon and class media | Before | After on phones |
| --- | ---: | ---: |
| RGBA favicon | 1011 × 1011, 664.3 kB | 88 × 88, 13.6 kB |
| Strength MP4 | 914.6 kB | 602.0 kB, reused |
| Aerobics MP4 | 1312.9 kB | 567.5 kB, reused |
| Boxing MP4 | 1091.2 kB | 512.0 kB |
| Functional MP4 | 1103.6 kB | 522.4 kB |
| HIIT MP4 | 1070.8 kB | 507.1 kB |
| Yoga WebP | 230.7 kB | 51.6 kB |

The production tree now has 15 MP4s totaling 12.89 MB and 65 WebPs totaling 11.44 MB, including 16 posters. The additional phone assets trade about 1.66 MB of repository storage for smaller on-device downloads. The original favicon artwork and Instagram monogram are archived under [assets/brand](assets/brand/).

| Production response | Before | After |
| --- | --- | --- |
| Reusable image and MP4 URLs | `public, max-age=0` | `public, max-age=86400, stale-while-revalidate=86400` |
| Fresh Next.js optimized image response | `public, max-age=14400, must-revalidate` | `public, max-age=86400, must-revalidate` |
| Content-hashed Next.js static file | Next.js default | `public, max-age=31536000, immutable` |
| PNG metadata icon | Next.js default | `public, max-age=0, must-revalidate` |

Older optimized cache entries can still carry the previous four-hour lifetime. The MP4 range check returned HTTP 206 with the same cache policy and the requested 1,024 bytes. Warm Home and Classes visits transferred zero image/video bytes in these runs. For an urgent asset replacement, publish under a new filename and update the corresponding reference so the browser and Next.js optimizer use a new cache key.

Chromium verified the PNG icon metadata, desktop About positioning, mobile slide crops, single-video playback, breakpoint changes, reduced-motion manual playback, offscreen pausing and resource disposal. The 1440px interaction pass also exercised Lenis scrolling, the collage reveal, pinned Arena equipment and the Gallery lightbox without browser errors. React Strict Mode kept the attached video playing and released a detached outgoing video. CLS stayed at or below 0.007 under the mobile throttle and was effectively zero in the unthrottled checks. Cold Home LCP was higher in this sample at both widths, so the audit does not establish a page-wide speedup. The production build and type checking passed. Lint reported the existing member QR image warning. Safari and Firefox were outside this audit.
