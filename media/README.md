# Media for Buffer

Finished episode files live here so Buffer can fetch them by a direct, permanent link.

- Layout: `media/week-NN/epNN-<slug>.mp4` plus `epNN-<slug>-cover.jpg`.
- Link used in Buffer (served as `video/mp4`, pinned to the commit so it never changes):
  `https://cdn.jsdelivr.net/gh/LOLCorp-PVT-LTD/RyanSinghSocials-@<commit-sha>/media/week-NN/<file>`
- jsDelivr limit: 20 MB per file. A 30 s 1080×1920 H.264 episode is about 5–15 MB.
- Fallback: `https://raw.githubusercontent.com/LOLCorp-PVT-LTD/RyanSinghSocials-/main/media/...` (served as octet-stream).
- Only finished, approved, QC-passed files go here. This repo is **public**.
