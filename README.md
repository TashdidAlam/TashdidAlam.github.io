# tashdidalam.github.io

My portfolio site. Built with [Astro](https://astro.build), published on GitHub Pages by GitHub Actions.

## Change the content

All text lives in `src/data/`:

| File | What it holds |
|---|---|
| `profile.ts` | Headline, intro, about text, numbers, contact links |
| `projects.ts` | Projects |
| `journey.ts` | Jobs, awards and degree |
| `certifications.ts` | Certifications and what I'm studying now |
| `toolbox.ts` | Tools by group |

To add a certification: put the badge picture in `src/assets/certs/`, copy a line in `certifications.ts`, and change the name, issuer, badge and link. Update the count in `profile.ts` too.

## Run it locally

Needs Node 22.23.4 or newer.

```
npm install
npm run dev
```

## Publish

Push to `main`. GitHub Actions checks types, internal links and Lighthouse scores (95 or more), then publishes. If a check fails, the live site stays as it is. External links are checked every Sunday.
