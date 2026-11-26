# تيك زون | TechZone

متجر إلكترونيات متكامل بلغتين (عربي RTL + إنجليزي): هواتف، لابتوبات، تابلت، إكسسوارات، كاميرات وألعاب.

A bilingual (Arabic RTL / English) electronics storefront: phones, laptops, tablets, accessories, cameras and gaming.

## Features
- 102 static pages: Arabic at `/`, English at `/en/`
- 36 products with detail pages, specs and related items
- 6 category pages + full catalog with live search, category filter and sorting
- Deals page with flash-sale countdown and stock bars
- Demo cart (localStorage): quantity, totals, free-shipping threshold
- Support/FAQ accordion, about, validated contact form (stored locally only)
- Original SVG product art, self-hosted Tajawal font, zero external requests
- Hidden from search engines (noindex meta + X-Robots-Tag header + robots.txt)

> Demo storefront: products, prices and reviews are sample data; no real payments.

## Build
```bash
node build.mjs   # regenerates dist/
```
Serve `dist/` with any static host.

## Stack
Plain HTML/CSS/JS, no frameworks, no build dependencies.
