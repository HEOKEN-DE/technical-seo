# Technical SEO Analyzer

<p align="center">
  <img src="icons/seo-logo.svg" alt="Technical SEO Analyzer" width="200">
</p>

<p align="center">
  A Chrome browser extension that analyzes technical SEO issues on any webpage and displays heading structure, meta tags, link problems, image optimization, structured data, and performance metrics in a clean, human-readable format.
</p>

<p align="center">
  <a href="https://buymeacoffee.com/wasim.alhafez" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="40"></a>
</p>

## Features

- **Heading analysis** — H1–H6 tree view with skip detection, click-to-scroll, and on-page highlight badges
- **Meta tags** — Title, description, canonical, robots, viewport, charset, Open Graph, Twitter Cards, and hreflang detection with character counts
- **Link audit** — Internal/external breakdown, empty href detection, missing anchor text, and noopener checks
- **Image checks** — Missing alt text, missing width/height (CLS risk), lazy loading, and oversized image detection
- **Structured data** — JSON-LD, Microdata, and RDFa detection with formatted previews
- **Performance metrics** — DOM size, render-blocking resources, TTFB, load timing, transfer size, and HTTP protocol
- **Dark & light themes** — Toggle between themes from the options menu
- **Per-site visibility** — Hide the bar on specific sites
- **Show/hide by default** — Choose whether the bar appears or stays hidden globally
- **Re-analyze button** — Manually re-run analysis for SPAs and dynamic content
- **Issue badge** — Total issue count displayed on the extension toolbar icon

## Installation

### From GitHub Releases (recommended)

1. Go to [Releases](https://github.com/HEOKEN-DE/technical-seo/releases)
2. Download the latest `.zip` file
3. Unzip the downloaded file
4. Open `chrome://extensions/` in Chrome
5. Enable **Developer mode** (top right)
6. Click **Load unpacked** and select the unzipped folder

### From Source

1. Clone the repository:
   ```bash
   git clone https://github.com/HEOKEN-DE/technical-seo.git
   ```
2. Open `chrome://extensions/` in Chrome
3. Enable **Developer mode** (top right)
4. Click **Load unpacked** and select the cloned folder

## Usage

1. Navigate to any website
2. The analyzer bar appears at the top of the page showing:
   - **H** — heading issue count
   - **Meta** — meta tag issue count
   - **Links** — link issue count
   - **Images** — image issue count
   - **Schema** — structured data issue count
   - **Perf** — performance issue count
3. Click the **info button** to expand the detailed breakdown panel
4. Switch between tabs to view each analysis category
5. Click any heading, link, or image item to scroll to it on the page
6. Toggle **Highlight headings** to show H1–H6 badges directly on the page
7. Click the **logo** for options (theme toggle, visibility, buy me a coffee)

## How It Works

The extension injects a content script that analyzes the page DOM after load. It checks heading hierarchy, meta tags, link attributes, image optimization, structured data markup, and performance metrics using the Performance API and Navigation Timing API.

All analysis happens locally in your browser. No data is sent anywhere.

## Permissions

| Permission | Why |
|---|---|
| `storage` | Save theme and visibility preferences |
| `activeTab` / `tabs` | Communicate between popup and content script |
| `<all_urls>` | Analyze any website |

## Tech Stack

- Vanilla JavaScript (no frameworks, no build tools)
- Chrome Extension Manifest V3
- CSS with custom properties for theming

## Support

If you find this extension useful, consider buying me a coffee:

<a href="https://buymeacoffee.com/wasim.alhafez" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="40"></a>

## License

MIT
