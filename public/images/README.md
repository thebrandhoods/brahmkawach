# Image drop-in guide

Drop your photos into this folder using the exact filenames below and they will
appear automatically — no code changes needed. Until then, each slot shows a
styled placeholder with the filename in development.

| File | Where it appears | Recommended crop |
| --- | --- | --- |
| `hero-bracelet.jpg` | Hero, right side | Portrait / square, 1600 × 1600 or larger |
| `chandan-girdhar-portrait.jpeg` | Meet Chandan, consultation profile | Portrait 3:4, 960 × 1280 |

## Reels

The four reel posters live in `public/images/reels/` and their matching muted
looping videos live in `public/videos/reels/`:

| Poster | Video | Instagram |
| --- | --- | --- |
| `reels/studio-diary.jpg` | `videos/reels/studio-diary.mp4` | [Reel](https://www.instagram.com/reel/DgDpE_NTPV4/) |
| `reels/vastu-building.jpg` | `videos/reels/vastu-building.mp4` | [Reel](https://www.instagram.com/reel/DgNSMFGPjei/) |
| `reels/restaurant-revival.jpg` | `videos/reels/restaurant-revival.mp4` | [Reel](https://www.instagram.com/reel/DgLFRcOR4iB/) |
| `reels/bracelet-fitting.jpg` | `videos/reels/bracelet-fitting.mp4` | [Reel](https://www.instagram.com/reel/Df5E75Os11M/) |

The videos are self-hosted (360 × 640, muted) so the marquee can autoplay and
loop without relying on Instagram's embed player. Replace a pair together if
you swap a reel.

## Recognition & events

The “The work, in the room” galleries use the photos in `recognition/`. Keep the
subject near the upper-middle of the frame; the cards crop to 4:5 and use a
per-image focal point.

Use compressed `.jpg` or `.webp` files. Next.js will optimise and serve modern
formats automatically. The page is fully responsive with or without images.
