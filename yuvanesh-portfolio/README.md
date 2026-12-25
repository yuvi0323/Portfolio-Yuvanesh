# Yuvanesh Naveen KS · Design engineering portfolio

Open `index.html` in a modern browser. The site uses plain HTML, CSS and JavaScript, and works from the filesystem or a static host. The contact form opens a draft in the visitor’s email app.

## Files

```text
index.html
project.html
css/styles.css
js/main.js
js/projects.js
assets/
  portrait.webp
  portfolio.pdf
  V3_Final_TMJ_Case_Study.pdf
  originals/
  MANIFEST.md
robots.txt
sitemap.xml
```

## Editing projects

Edit `js/projects.js`. The list order controls numbering and previous/next navigation. Each entry has a unique ID, category, filter group, metadata, case-study text and one or more images. For each image, pair the WebP filename stem with descriptive alternative text. The first image becomes the card and case-study cover. A PDF-only card can set `pdf` to its path under `assets/`; it links directly to the document and is excluded from case-study navigation. Keep images under `assets/` and put any untouched versions under `assets/originals/`. Add or remove that project’s URL in `sitemap.xml` when changing the list.

## Image mapping

| Section or project | WebP filename stems |
| --- | --- |
| Portrait | `portrait` |
| 01 Wire Straightener | `01-wire-straightener-render` |
| 02 Pulser Receiver | `02-pulser-receiver-render`, `02-pulser-receiver-product`, `02-pulser-receiver-as-built`, `02-concept-a-rejected-sketch`, `02-concept-b-selected-sketch` |
| 03 Wear Debris Sensor | `03-wear-debris-housing-render` |
| 04 Vibration Sensor | `04-vibration-sensor-render`, `04-vibration-sensor-section-view`, `04-vibration-sensor-outline-drawing`, `04-vibration-sensor-exploded-view`, `04-vibration-sensor-mounted-on-pipe`, `04-vibration-sensor-magnet-mount` |
| 05 Inert Gas Probe | `05-inert-gas-probe-render`, `05-inert-gas-probe-parts-breakdown` |
| 06 LAM Research | `06-lam-system-integration-render` |
| 07 Vedanta Site | `07-vedanta-general-arrangement` |
| 08 Magnetic Clamp | `08-magnetic-clamp-render` |
| 09 VTOL Tilt Mechanism | `09-vtol-tilt-mechanism-render` |
| 10 Animal Feeder | `10-animal-feeder-render`, `10-animal-feeder-exploded-view` |
| Drawings | `doc-cross-section-with-bom`, `doc-sheet-metal-flat-pattern`, `doc-released-assembly-drawing` |
| Y-fork FEA | `fea-yfork-drawing`, `fea-total-deformation`, `fea-equivalent-stress` |

## Portfolio PDF and source details

- **Portfolio PDF.** The Contact section downloads the supplied 40-page portfolio. The site uses its project names, dates, roles and supervisors. To update the download, replace `assets/portfolio.pdf`.
- **Y-fork study setup.** Page 37 of the PDF repeats the provisional values from the brief. The drawing on page 36 calls out AISI 1020. Check the original analysis setup for the modelled material, yield strength, load and supports before updating the table and safety factor in `index.html`.
- **Wear Debris Sensor Housing finish.** Page 14 mentions anodising and a material change from aluminium to mild steel. Confirm which revision was anodised before assigning that finish to a specific revision.
- **Optional photographs.** The asset manifest lists no separate Wire Straightener or Magnetic Clamp photos and no Vedanta site photos. Those cases use the supplied renders or general arrangement drawing.

## Deploy

1. **GitHub Pages.** Copy this folder’s contents to the repository root. In **Settings → Pages**, choose **Deploy from a branch** and select your publishing branch and root directory.
2. **Netlify.** Upload the extracted folder using Netlify’s manual deploy, or connect its repository and select the directory containing `index.html` as your publish directory. Leave the build command blank.
3. Replace `https://portfolio.example/` throughout `sitemap.xml` with the deployed base address, including the project path if GitHub Pages uses one. Add `Sitemap: https://your-domain/path/sitemap.xml` to `robots.txt` if you control that origin’s root. Update the Open Graph image and JSON-LD image to absolute URLs in `index.html` and add your deployed canonical URL.
