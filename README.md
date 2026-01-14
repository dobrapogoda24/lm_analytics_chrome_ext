# LM Analytics Opt-Out Chrome Extension

This Chrome extension automatically sets an `analytics_opt_out=1` cookie for every site you visit.

## Installation

1. Open Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode** in the top-right corner.
3. Click **Load unpacked**.
4. Select the `lm_analytics_chrome_ext` folder.

The extension will appear as **LM Analytics Opt-Out** in your extensions list.

## Verification

1. Visit any website.
2. Open DevTools → **Application** → **Cookies**.
3. Confirm `analytics_opt_out=1` is present.
