# sarahfrancis.dev

Business site and developer portfolio for Sarah Francis: tech and automation for small businesses.

**Less tech hassle. More business.**

## Stack

- **React 19** + **TypeScript**, built with **Vite**
- **Tailwind CSS v4**, with the design's colours and fonts as theme tokens in `src/index.css`
- **React Router** for pages
- Self-hosted fonts (Inter Tight, Space Mono) via Fontsource, with no Google Fonts requests
- Deployed on Vercel

## Pages

| Route    | What it is                                              |
| -------- | ------------------------------------------------------- |
| `/`      | Client-facing homepage: services, process, contact      |
| `/about` | Background, timeline, tools and projects                |
| `/work`  | Developer case studies (Booking Scheduler API)          |
| `*`      | 404                                                     |

## Project structure

```
src/
  components/
    layout/   Nav, Footer, Section, BlueprintBand, ButtonLink, ScrollToHash
    work/     Case study components
  content/    Site copy and config (name, email, nav)
  pages/      One file per route
  index.css   Design tokens (Tailwind @theme) and global styles
```

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and production build
npm run lint     # oxlint
```
