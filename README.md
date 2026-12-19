# Umakanth Ayalasomayajula · Portfolio

**Live:** [umakanth.vercel.app](https://umakanth.vercel.app)

Interactive 3D portfolio for Uma, a Solutions Architect and Data Engineer building Snowflake and cloud data platforms for freight rail, asset management, energy, banking and healthcare.

Built on [Naresh Khatri's 3D portfolio template](https://github.com/Naresh-Khatri/3d-portfolio) (MIT License). Thank you, Naresh.

## Run locally

Requires Node.js 20.9+ and pnpm 11.

```
pnpm install
cp .env.example .env.local   # add RESEND_API_KEY for the contact form
pnpm dev
```

Open http://localhost:3000.

## Where things live

| What | File |
| --- | --- |
| Name, tagline, email, links, site URL | `src/data/config.ts` |
| Keyboard skills and work experience | `src/data/constants.ts` |
| Projects | `src/data/projects.tsx` |
| Project cover diagrams | `public/assets/projects-screenshots/<id>/architecture.png` |
| Keycap and skill icons | `public/assets/keyboard/logos/`, `public/assets/logos/skills/` |
| Resume PDF | `public/Umakanth_Ayalasomayajula_Resume.pdf` |

## Deploy

Push to GitHub, import the repo in [Vercel](https://vercel.com), add `RESEND_API_KEY` in the project's environment variables, then set `site` in `src/data/config.ts` to the final URL.

## License

MIT. The original copyright notice for the template is kept in `LICENSE`.
