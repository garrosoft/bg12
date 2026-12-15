# Recruiting profile: how to update

## What's here

| File | What it is | Edit it? |
|---|---|---|
| `profile.js` | All of her info: name, events, stats, photos, contacts | **Yes, this is the only file you normally touch** |
| `index.html` | The page shell. The 4 lines at the top are the link preview text | Only the title and description lines at the top |
| `photos/` | Optimized photos go here | Add files |
| `tools/photo-optimizer.html` | Shrinks photos and removes location data | Just open it in a browser |
| `css/`, `js/` | Design and page code | No |

## Common updates

**Change any text or stat.** Open `profile.js` in Notepad or VS Code, change the value between the quotes, save, refresh the page.
Rules: keep the quotes and commas. A blank `""` hides that item. An empty list `[]` hides the whole section.

**Add the highlight video.** Upload to YouTube (visibility Public or Unlisted, "Made for kids" = No, comments off). Copy the ID from the link (the part after `v=`) into `video.youtubeId`.

**Add photos.**
1. Open `tools/photo-optimizer.html` in Chrome or Edge.
2. Choose "Header photo" for the top photo, or "Gallery photo" for the others. Drop the photos in.
3. Download both files for each photo (the full one and the `-thumb` one) and move them into `photos/`.
4. List each gallery photo in `profile.js` under `gallery`, e.g. `{ src: "photos/action-1.webp", caption: "#7 · Interception · NFL Flag Championships 2026" }`.
Best results: 5–9 gallery photos, horizontal, she's clearly visible.
iPhone photos in HEIC format: on the iPhone, go to Settings > Camera > Formats > Most Compatible, or share the photo as JPEG first.

**Add a tournament.** Copy one `{ ... },` block inside `bigStage`, paste it at the top of the list, and fill it in.

**Update the date.** Change `updated` at the top of `profile.js` each time.

**Before each season**, also update the 4 preview lines at the top of `index.html` (title, description) so texted links look current.

## Printable résumé

The "Print résumé" button prints a clean, white version (no photos or video). In the print dialog choose "Save as PDF" to make a file to email.

## Putting it online (free)

Recommended: **GitHub Pages**.
1. Create a free GitHub account and a new public repository (e.g. `recruiting-profile`).
2. Upload all of these files ("Add file > Upload files"), keeping the folders.
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute the site is live at `https://<username>.github.io/recruiting-profile/`.
5. Later, edit `profile.js` right on GitHub (pencil icon) from any computer or phone. Changes go live in about a minute.

**Custom domain** (~$12/year, from Cloudflare, Porkbun, or Namecheap): add it under Settings > Pages > Custom domain and follow the DNS instructions there. Then set `og:image` in `index.html` to `https://yourdomain.com/photos/hero.webp` so text-message previews show her photo.

Note: anything on a public site can be seen by anyone. Keep home address, birthdate, and phone numbers off of it.
