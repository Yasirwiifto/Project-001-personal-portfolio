
# Frontend Structure and Component Architecture

## 1. Document Information

| Field | Details |
|---|---|
| Project | Project 001 – Personal Portfolio |
| Author | Yasir Mohamed |
| Version | 1.0 |
| Date | 8 December 2026 |
| Status | In progress |
| Development Approach | Agile |

## 2. Objective

Establish a modular, scalable and maintainable
frontend architecture for a personal brand and
professional portfolio website.

The website will present my personal background,
professional experience, projects and published
articles while supporting professional networking.

## 3. Approved Architecture

| Component | Decision |
|---|---|
| Application Framework | React |
| Programming Language | TypeScript |
| Build Tool | Vite |
| Styling | CSS and Tailwind CSS |
| Routing | React Router v7 |
| Architecture | Client-side routed website |
| Default Theme | Dark |
| Languages | English and Somali |

## 4. Approved Navigation

The website will contain the following primary pages:

- Home — accessible through the brand logo.
- About — personal and professional background.
- Experience — employment, leadership and development.
- Projects — project portfolio and case studies.
- Blog — articles, research and personal insights.
- Contact — professional contact channels.

## 5. Routing Structure

| Route | Page | Status |
|---|---|---|
| / | Home | Implemented |
| /about | About | Implemented |
| /experience | Experience | Implemented |
| /projects | Projects | Implemented |
| /projects/:slug | Individual project | Pending |
| /blog | Blog | Implemented |
| /blog/:slug | Individual article | Pending |
| /contact | Contact | Implemented |
| * | Page not found | Implemented |

The six primary page routes and wildcard fallback
route are now implemented and verified through
local browser testing.

Individual project and article routes remain pending.


## 6. Checkpoint 01 — React Router Integration

### 6.1 Dependency Installation

Installed React Router using the following command:

```bash
npm install react-router@7
```

Verified the installed version using:

```bash
npm ls react-router --depth=0
```

### 6.2 Verified Environment

| Technology | Version |
|---|---|
| Node.js | 24.23.0 |
| React Router | 7.18.7 |
| Vite | 8.4.1 |

### 6.3 Dependency Changes

| Package | Version | Relationship |
|---|---|---|
| react-router | 7.18.7 | Direct dependency |
| cookie | 1.1.1 | Transitive dependency |
| set-cookie-parser | 2.7.3 | Transitive dependency |

npm updated package.json and package-lock.json
to record the dependency installation.

The installation audit reported zero known
vulnerabilities at the time of installation.

### 6.4 Application Entry Point

Updated src/main.tsx to integrate BrowserRouter.

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

BrowserRouter provides routing context to the
application and prepares it for URL-based navigation.

### 6.5 Design Rationale

React Router in declarative mode allows the project
to retain its existing React and Vite configuration.

The routing architecture will support:

- Navigation between individual pages.
- Shareable project and article URLs.
- Reusable navigation and layout components.
- Browser history navigation.
- Future expansion of website content.

## 7. Dependency Security and Troubleshooting

### 7.1 Installation-Script Warning

npm reported an unapproved installation script
for fsevents@2.3.3.

The following commands supported the investigation:

```bash
npm install-scripts ls
npm explain fsevents
```

The investigation identified fsevents as an optional
development dependency of Vite.

### 7.2 Security Decision

The project will leave the installation script
unapproved because current functionality tests
have not demonstrated a need for approval.

This decision follows the principle of least privilege.

### 7.3 Development Server Troubleshooting

Vite detected an existing development process
and prevented a duplicate server from starting.

The troubleshooting process involved:

1. Identifying the existing process.
2. Verifying its process ID and ownership.
3. Requesting graceful termination using SIGTERM.
4. Confirming process termination.
5. Starting a fresh development server.
6. Verifying browser functionality.

### 7.4 Hot Module Replacement

A temporary heading modification confirmed that:

- Vite detected saved source changes.
- The browser updated automatically.
- React Fast Refresh preserved component state.
- The original heading returned after restoration.

## 8. Testing and Quality Assurance

| Test | Result |
|---|---|
| Dependency installation | Passed |
| React Router version verification | Passed |
| Node.js compatibility with React Router | Passed |
| Dependency manifest review | Passed |
| Lockfile review | Passed |
| Development server availability | Passed |
| React interactivity | Passed |
| File watching | Passed |
| Hot Module Replacement | Passed |
| BrowserRouter initial rendering | Passed |
| TypeScript compilation | Passed |
| Production build | Passed |
| ESLint | Passed |
| Application route navigation | Pending |

No application errors appeared in the visible
browser console during initial router integration.
Some filtered console messages remain uninspected.

### 8.1 Production Build and Lint

```bash
npm run build && npm run lint
```

Both commands completed without reporting errors.

### 8.2 Build Metrics

| Metric | Before | After |
|---|---:|---:|
| Modules transformed | 20 | 25 |
| Build duration | 132 ms | 143 ms |
| JavaScript bundle | 221.94 kB | 258.97 kB |
| Gzip JavaScript | 69.19 kB | 82.16 kB |
| CSS bundle | 16.33 kB | 16.33 kB |

The JavaScript bundle increased by approximately 16.7%
after integrating React Router.

Build duration represents individual local build
measurements rather than a formal performance benchmark.

## 9. Implementation Progress

- [x] Approve website architecture and navigation.
- [x] Inspect existing frontend structure.
- [x] Install and verify React Router.
- [x] Review dependency security warning.
- [x] Verify development server and HMR.
- [x] Integrate BrowserRouter.
- [x] Complete initial build and lint checks.
- [x] Establish component and page directories.
- [x] Create individual page components.
- [x] Configure primary application routes.
- [x] Verify direct URL access and fallback routing locally.
- [ ] Implement the shared navigation header.
- [ ] Implement the shared footer.
- [ ] Implement individual project and article routes.
- [ ] Test internal navigation.
- [ ] Complete final documentation and verification.

## 10. Version Control Strategy

The project uses small, focused Git commits to
record each meaningful implementation checkpoint.

Each checkpoint follows this workflow:

1. Implementation.
2. Testing.
3. Code review.
4. Documentation.
5. Selective staging.
6. Git commit.
7. GitHub push.
8. Repository verification.

## 11. Outstanding Considerations

- Search engine optimisation and blog indexing.
- Production hosting configuration for direct URLs.
- Responsive design and accessibility testing.
- Bilingual content architecture.
- Blog content management.
- Project case study implementation.

## 12. Related Documentation

- [Project Planning](01-project-planning.md)
- [Foundation and Design](02-foundation-and-design.md)
- [Development Environment](03-development-environment.md)
- [Brand Typography](04-brand-typography.md)
- [Brand Colour and Theme](05-brand-colour-and-theme.md)

## 13. Checkpoint 02 — Page Components and Routing

### 13.1 Objective

Establish independent page components and implement
client-side routing for the personal portfolio website.

### 13.2 Implementation

- Created the components and pages directories.
- Created seven independent React page components.
- Configured application routes in src/App.tsx.
- Removed the Vite starter interface.
- Implemented wildcard fallback routing.
- Preserved the existing brand typography and dark theme.

### 13.3 Browser Testing

| Route | Expected Page | Result |
|---|---|---|
| / | Home | Passed |
| /about | About | Passed |
| /experience | Experience | Passed |
| /projects | Projects | Passed |
| /blog | Blog | Passed |
| /contact | Contact | Passed |
| /unknown | 404 — Page Not Found | Passed |

All seven route-rendering tests passed in Chrome
using the local development server.

The custom 404 page confirms client-side fallback
routing. Production HTTP status codes remain unverified.

### 13.4 Code Quality Validation

Executed:

```bash
npm run build && npm run lint
```

| Validation | Result |
|---|---|
| TypeScript compilation | Passed |
| Vite production build | Passed |
| ESLint | Passed |

### 13.5 Build Metrics

| Metric | Previous | Current |
|---|---:|---:|
| Modules transformed | 25 | 28 |
| Build duration | 143 ms | 139 ms |
| JavaScript bundle | 258.97 kB | 259.12 kB |
| Gzip JavaScript | 82.16 kB | 82.31 kB |
| CSS bundle | 16.33 kB | 14.04 kB |
| Gzip CSS | 6.03 kB | 5.37 kB |

These results represent individual local builds,
not formal performance benchmarks.

### 13.6 Technical Knowledge Gained

- Modular component architecture.
- Separation of concerns.
- Client-side routing.
- URL-to-component mapping.
- Wildcard fallback routes.
- Production build validation.
- Static code analysis using ESLint.

### 13.7 Outstanding Tasks

- Shared header and navigation.
- Shared footer.
- Internal navigation testing.
- Responsive layout.
- Individual project and article routes.
- Production hosting configuration.

### 13.8 Version Control

Planned commit message:

`feat: establish portfolio page components and routes`

## 14. Checkpoint 03 — Shared Header, Navigation and Footer

### 14.1 Objective

Establish a consistent and reusable application layout
across the personal portfolio website.

### 14.2 Implementation

- Created Header.tsx.
- Created Navigation.tsx.
- Created Footer.tsx.
- Integrated shared components into App.tsx.
- Implemented client-side navigation using React Router.
- Implemented active and hover navigation styling.
- Updated the brand wordmark to Yasir Mohamed.
- Preserved the approved dark theme and turquoise accent.
- Added keyboard focus styling.
- Implemented a dynamic copyright year.
- Added GitHub and Contact links to the footer.

### 14.3 Component Responsibilities

| Component | Responsibility |
|---|---|
| Header | Brand identity and shared navigation |
| Navigation | Primary page links and active route styling |
| Footer | Copyright information and additional links |
| App | Shared layout and application routing |
| index.css | Global styling and layout rules |

### 14.4 Browser Testing

| Test | Result |
|---|---|
| Home page rendering | Passed |
| About page rendering | Passed |
| Experience page rendering | Passed |
| Projects page rendering | Passed |
| Blog page rendering | Passed |
| Contact page rendering | Passed |
| Shared header rendering | Passed |
| Shared footer rendering | Passed |
| Active navigation styling | Observed |
| Browser history navigation | Pending confirmation |
| Footer link functionality | Pending confirmation |
| Responsive layout testing | Pending |
| Keyboard accessibility testing | Pending |

### 14.5 Code Quality Validation

Executed:

```bash
npm run build && npm run lint
```

| Validation | Result |
|---|---|
| TypeScript compilation | Passed |
| Vite production build | Passed |
| ESLint | Passed |

### 14.6 Build Metrics

| Metric | Previous | Current |
|---|---|---|
| Modules transformed | 28 | 31 |
| Build duration | 139 ms | 143 ms |
| JavaScript bundle | 259.12 kB | 260.41 kB |
| Gzip JavaScript | 82.31 kB | 82.69 kB |
| CSS bundle | 14.04 kB | 15.10 kB |
| Gzip CSS | 5.37 kB | 5.65 kB |

These measurements represent individual local builds,
not formal performance benchmarks.

### 14.7 Technical Knowledge Gained

- Reusable React components.
- Component composition.
- Separation of concerns.
- React Router Link and NavLink.
- Active route styling.
- Semantic HTML.
- CSS Flexbox.
- CSS custom properties.
- Keyboard focus styling.
- Dynamic JavaScript values.
- Production build validation.

### 14.8 Outstanding Tasks

- Complete remaining navigation tests.
- Implement responsive desktop and mobile layouts.
- Conduct accessibility testing.
- Implement individual project and article routes.
- Configure production hosting.

### 14.9 Version Control

Planned commit message:

`feat: implement shared header navigation and footer`
