# 2Y Anniversary

A cute, pastel, mobile-first anniversary website for Akritee, celebrating 11 December 2024 to 11 December 2026.

## Website structure

The site is now made of separate webpages, not a slideshow:

- `index.html`: home page and navigation
- `story.html`: horizontal relationship timeline
- `letter.html`: anniversary letter
- `gallery.html`: six-photo gallery with no captions
- `reasons.html`: reasons why I love Akritee
- `quiz.html`: four-question relationship quiz
- `song.html`: Be Intehaan music video
- `surprises.html`: interactive notes and compliments
- `future.html`: shared future bucket list and date idea
- `proposal.html`: playful anniversary re-proposal

Shared styling and floating decorations are in `style.css` and `site.js`.

## Music

The website attempts to autoplay the official Tips Official YouTube video for **Be Intehaan**. Browsers may block autoplay with sound until the visitor interacts with the site. The music control remains available as a fallback. The separate song page also contains the full official video player.

## Add your photos

Place your images in the `images` folder using these exact filenames:

- `silver-aj.jpg`
- `rodrigues-aj.jpg`
- `pomponette.jpg`
- `birthday-beach.jpg`
- `together-01.jpg`
- `together-02.jpg`

The gallery displays photos without captions. Keep the filenames exact, or update the matching image paths in `gallery.html`.

## Publish with GitHub Pages

1. Open the repository settings on GitHub
2. Select **Pages** in the sidebar
3. Under **Build and deployment**, choose **Deploy from a branch**
4. Select the `main` branch and `/ (root)` folder, then save
5. Wait for GitHub Pages to publish the site. The public URL will appear in the Pages settings

The repository must contain `index.html` at its root.
