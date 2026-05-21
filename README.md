# Portfolio React Pro

Professional React + Vite migration of the original HTML/CSS portfolio, preserving the same dark aesthetic, layout feel, and section flow with subtle modern transparency upgrades.

## Tech Stack

- React (functional components)
- Vite
- React Router
- Structured global CSS (base/layout/components/pages/responsive)

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Folder Structure

```text
src/
├── assets/        # Local images used across profile/projects
├── components/    # Reusable UI units (cards, grids, header, navbar)
├── data/          # Static content contracts (profile, skills, projects, socials)
├── hooks/         # Shared hooks (route-based scroll behavior)
├── layouts/       # App shell with sidebar + top navigation
├── pages/         # Route pages: Home, About, Skills, Projects, Contact
├── styles/        # Global CSS layers by concern
├── utils/         # Shared constants/helpers (navigation config)
├── App.jsx        # Route definitions
└── main.jsx       # App bootstrap + BrowserRouter
```

## Routing

- `/` Home (hero and summary)
- `/about` About + education timeline
- `/skills` Skills categories
- `/projects` Project portfolio cards
- `/contact` Contact transparency + mailto CTA

## Design Notes

- Original visual direction retained: dark theme, two-column shell, sticky sidebar.
- Visual transparency added with translucent surfaces and frosted-glass blur.
- System transparency added with project status/role metadata and explicit communication details.

## Data Contracts

- `profileData`: `{ name, title, subtitle[], email, phone, location, avatar, about, responseTime, preferredChannel }`
- `skillsData`: `{ category, items[] }[]`
- `projectsData`: `{ id, title, description, image, tech[], demoUrl, sourceUrl, status, role }[]`
- `socialData`: `{ id, label, href, icon }[]`

## Accessibility and Motion

- Semantic sectioning and nav labels.
- Reduced-motion support via `prefers-reduced-motion`.
- Minimal, smooth transitions for interactive elements.
