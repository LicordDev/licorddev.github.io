# LicordDev

The LicordDev studio site and DEADLINE showcase. The site uses static HTML, CSS, and JavaScript and runs directly on GitHub Pages.

## Update the site

- **Studio and game copy**. Edit the hero, DEADLINE, and About sections in `index.html`.
- **LicordDev branding**. Replace the square icon and wordmark in `assets/images/licorddev/`. The icon appears in the header, About section, and browser tab. The hero crops the wordmark vertically around its center. Adjust `.hero-wordmark` in the stylesheet if the replacement uses a different composition.
- **Game artwork**. Replace `assets/images/deadline/icon.png` for the hero and `logo.png` for the game wordmark. Keep the filenames or update the paths in both `assets/css/site.css` and `index.html` as applicable. Transparent PNG works well for the wordmark.
- **Screenshots**. Add images to `assets/images/deadline/` and copy an existing gallery list item in `index.html`. Update the link, image path, descriptive alt text, and visible caption. The viewer picks up items in their page order.
- **Trailer**. In `index.html`, update both trailer links and set `data-video-id` to the new YouTube video ID. Replace the poster image path and its dimensions if the artwork changes. Enable embedding on the video in YouTube if you want in-page playback.
- **Socials**. Edit the links in the footer of `index.html`.
- **Styling**. Edit the color variables and responsive styles in `assets/css/site.css`.

## Preview and publish

Open `index.html` in a browser to preview the layout. For the YouTube embed, serve the site over HTTP. For example, if Python is installed, run `python -m http.server 8000` from the repository root and open `http://localhost:8000`.

Push the site files to `main`. In the GitHub repository, set **Settings → Pages → Build and deployment** to **Deploy from a branch**, then select **main** and **/ (root)**. The Pages settings show the published URL after deployment.
