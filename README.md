# FactoryPro – React Website

Responsive multi-page FactoryPro industrial website built with React, Vite and React Router.

## Requirements

- Node.js 20.19+ (Node.js 22 LTS recommended)
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Pages and routes

| Page | Route |
| --- | --- |
| Home | `/` |
| About Us | `/about` |
| Custom Manufacturing / Services | `/services` or `/manufacturing` |
| Blog | `/blog` |
| Blog item route | `/blog/:postId` |
| Projects | `/projects` or `/project` |
| Pricing Plan | `/pricing` or `/pricing-plan` |
| Contact Us | `/contact` or `/contact-us` |

All route configuration is in `src/App.jsx`.

## Project structure

```text
src/
├── App.jsx
├── App.css
├── index.css
├── components/
│   ├── Navbar/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   └── Footer/
│       ├── Footer.jsx
│       └── Footer.css
├── pages/
│   ├── Home/
│   ├── About/
│   ├── Service/
│   ├── Blog/
│   ├── Project/
│   ├── Pricing/
│   └── Contact/
└── assets/
    ├── backgrounds/
    ├── icons/
    ├── images/
    │   ├── about/
    │   ├── blog/
    │   ├── clients/
    │   ├── contact/
    │   ├── hero/
    │   ├── pricing/
    │   ├── process/
    │   ├── projects/
    │   ├── services/
    │   ├── team/
    │   └── testimonials/
    └── logos/
```

Each page and shared component has its own JSX and CSS file. Assets have been moved into purpose-based folders and generic file names have been replaced with descriptive names; all JSX asset imports were updated.

## Notes

- The project gallery category controls filter the project cards.
- The mobile navigation is collapsible and route navigation uses React Router.
- The contact form performs browser-side required-field validation and displays a confirmation state. It is not connected to a server/API, so connect a backend or email service before using it to receive real enquiries.
- Social profile destinations and legal-policy pages were not supplied in the design brief; those links should be connected when the real URLs/content are available.
