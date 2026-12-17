# Qwen Guide

Bilingual RU/EN static documentation website for running a Qwen 27B GGUF model on two Kaggle NVIDIA T4 GPUs and connecting OpenAI-compatible clients.

## Pages

- Home — overview, requirements and three real integration scenarios.
- Guide — Kaggle access and verification, T4 ×2 setup, model download and server startup.
- Connect — API test, Telegram bot, CLI agent notes and DeepSeek Harness.
- Security — API keys, tokens and local agent permissions.
- FAQ — five concise answers with FAQPage structured data.
- Privacy — local preferences and consent-based analytics setup.
- Search, custom 404 and setup completion pages.
- English content is under `/en/`.

## Stack

Static HTML, CSS and JavaScript. No server-side form endpoint or build step is required. Designed for GitHub Pages.

The Liquid Glass 1.3.1 library is vendored at `assets/liquid-glass.min.js` under its MIT license. Attribution and license text are in `THIRD_PARTY_LICENSES.md`.

## Publish with GitHub Pages

1. Open repository Settings → Pages.
2. Select Deploy from a branch.
3. Choose `main` and `/ (root)`, then Save.
4. The project URL is `https://tandi345645321.github.io/gaid/`.

## Analytics

GA4 is not enabled by default. To enable it, add the site's GA4 Measurement ID to `GA_MEASUREMENT_ID` in `script.js`. The library is loaded only after explicit analytics consent. Consent defaults to denied.

## Why some brief items are adapted or omitted

This is an independent technical guide, not a business landing page. There is no lead form or backend, no physical address, and no supplied customer testimonials. To avoid fabricating data, the site uses three verifiable integration scenarios rather than invented case studies, and omits maps, fake reviews and response-time promises. The completion page is a guide-finished state, not a fake form submission.

The CLI file `visual.py` was mentioned in the supplied source but was not provided; the site states this limitation instead of offering a non-existent download.

## Maintenance

Update page titles, descriptions, canonical URLs, language alternates and sitemap when adding pages. Keep secrets out of this repository.
