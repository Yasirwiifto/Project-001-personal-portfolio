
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
| /projects/:slug | Individual project | Implemented |
| /blog | Blog | Implemented |
| /blog/:slug | Individual article | Implemented |
| /contact | Contact | Implemented |
| * | Page not found | Implemented |

All nine route definitions are now implemented
and verified through local browser testing.

Individual project and article pages use dynamic
URL parameters and structured TypeScript data.

Invalid project and article slugs display
resource-specific fallback pages.

Unknown application routes display the global
page-not-found component.

Production hosting and HTTP status codes
remain unverified.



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
| Application route navigation | Passed |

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
- [x] Implement the shared navigation header.
- [x] Implement the shared footer.
- [x] Implement responsive navigation.
- [x] Implement keyboard accessibility features.
- [x] Implement individual project and article routes.
- [x] Implement structured project and article data.
- [x] Test internal navigation.
- [x] Verify dynamic routes on desktop and mobile.
- [x] Complete checkpoint build and lint validation.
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

## 15. Checkpoint 04 — Responsive Layout and Accessibility

### 15.1 Objective

Implement a responsive and keyboard-accessible application
layout that provides consistent navigation across mobile,
tablet and desktop screen sizes.

### 15.2 Implementation

- Implemented a responsive mobile navigation menu.
- Added an interactive Menu and Close toggle.
- Used React state to manage navigation visibility.
- Used React Router location tracking to close the menu
  when the application route changes.
- Implemented automatic menu closure after link activation.
- Implemented Escape key support.
- Implemented keyboard focus restoration.
- Added aria-expanded and aria-controls attributes.
- Added an accessible navigation label.
- Implemented visible keyboard focus indicators.
- Introduced a mobile navigation breakpoint below 768px.
- Improved mobile header, main content and footer spacing.
- Added minimum-height controls for mobile navigation.
- Preserved the approved dark theme and turquoise accent.
- Preserved the existing desktop navigation layout.

### 15.3 Modified Files

| File | Responsibility |
|---|---|
| Header.tsx | Menu state, toggle controls and focus management |
| Navigation.tsx | Navigation visibility and link activation |
| index.css | Responsive layout and accessibility styling |

### 15.4 Responsive Layout Testing

| Viewport | Layout | Result |
|---|---|---|
| 320 × 842 | Small mobile | Passed |
| 380 × 842 | Mobile | Passed |
| 767 × 842 | Mobile breakpoint boundary | Passed |
| 768 × 842 | Tablet breakpoint boundary | Passed |
| 1024 × 842 | Large tablet / small desktop | Passed |
| 1440 × 900 | Desktop | Passed |

The application displayed collapsible navigation below
768px and horizontal navigation at 768px and above.

No visible horizontal clipping occurred during mobile
layout testing.

### 15.5 Functional Testing

| Test | Result |
|---|---|
| Mobile menu opening | Passed |
| Mobile menu closing | Passed |
| About navigation | Passed |
| Experience navigation | Passed |
| Projects navigation | Passed |
| Blog navigation | Passed |
| Contact navigation | Passed |
| Active navigation styling | Passed |
| Automatic menu closure | Passed |
| Browser Back navigation | Passed |
| Browser Forward navigation | Passed |
| Brand link navigation | Passed |
| Footer Contact link | Passed |
| External GitHub link | Passed |

### 15.6 Keyboard Accessibility Testing

| Test | Result |
|---|---|
| Tab navigation | Passed |
| Visible focus indicators | Passed |
| Enter key activation | Passed |
| Space key activation | Passed |
| Shift + Tab reverse navigation | Passed |
| Escape key menu closure | Passed |
| Focus restoration to menu button | Passed |
| Keyboard link activation | Passed |

Manual keyboard testing confirmed that users could operate
the mobile navigation without a mouse.

Full accessibility compliance and assistive technology
compatibility require further evaluation.

### 15.7 Horizontal Overflow Testing

Testing took place in Chrome Incognito mode.

| Measurement | Result |
|---|---|
| Viewport width | 320px |
| Content width | 320px |
| Horizontal overflow | False |

The closed mobile layout passed the quantitative horizontal
overflow test. The expanded menu also passed visual testing.

### 15.8 Browser Console Validation

Browser extension-related warnings appeared during testing
in the standard Chrome browsing session.

Testing in Chrome Incognito mode showed no visible
application errors or warnings.

### 15.9 Code Quality Validation

Executed:

`npm run build && npm run lint`

| Validation | Result |
|---|---|
| TypeScript compilation | Passed |
| Vite production build | Passed |
| ESLint validation | Passed |

### 15.10 Build Metrics

| Metric | Previous | Current |
|---|---|---|
| Modules transformed | 31 | 31 |
| Build duration | 143ms | 139ms |
| HTML bundle | 0.48 kB | 0.48 kB |
| CSS bundle | 15.10 kB | 16.13 kB |
| CSS gzip | 5.65 kB | 5.88 kB |
| JavaScript bundle | 260.41 kB | 260.94 kB |
| JavaScript gzip | 82.69 kB | 82.94 kB |

The combined compressed CSS and JavaScript size increased
by approximately 0.48 kB (0.54%).

### 15.11 Technical Knowledge Gained

- Responsive web design.
- CSS media queries.
- Responsive breakpoints.
- Boundary value analysis.
- React state management.
- Conditional rendering and styling.
- Keyboard accessibility.
- ARIA attributes.
- Focus management.
- Browser history navigation.
- Horizontal overflow detection.
- Production build validation.
- Regression testing.

### 15.12 Version Control

Planned commit message:

`feat: implement responsive navigation and keyboard accessibility`

## 16. Checkpoint 05 — Individual Project and Article Routes

### 16.1 Objective

Implement reusable, data-driven project and article
pages using dynamic routing and structured TypeScript
data.

### 16.2 Implementation

- Created the src/data directory.
- Defined Project and Article TypeScript interfaces.
- Created structured project and article datasets.
- Implemented dynamic project and article routes.
- Used useParams to retrieve URL parameters.
- Used Array.find to locate individual records.
- Used Array.map to generate project and article listings.
- Used unique slugs as React list keys.
- Implemented dynamic links using template literals.
- Implemented resource-specific fallback pages.
- Added return navigation to Projects and Blog.
- Preserved the shared header, navigation and footer.
- Preserved active parent navigation styling.

### 16.3 Files Created

| File | Responsibility |
|---|---|
| src/data/projects.ts | Project interface and structured data |
| src/data/articles.ts | Article interface and structured data |
| src/pages/ProjectDetails.tsx | Individual project rendering |
| src/pages/ArticleDetails.tsx | Individual article rendering |

### 16.4 Files Modified

| File | Responsibility |
|---|---|
| src/App.tsx | Dynamic route configuration |
| src/pages/Projects.tsx | Data-driven project listing |
| src/pages/Blog.tsx | Data-driven article listing |
| src/index.css | Heading line-height correction |

### 16.5 Architecture and Design Rationale

Project and article data are maintained separately
from presentation components.

This separation of concerns allows new content
to be added without creating a separate React
component or route definition for every record.

Each record uses a unique, URL-friendly slug
to identify its corresponding detail page.

### 16.6 Dynamic Route Testing

| Route | Expected Result | Status |
|---|---|---|
| /projects | Project listing | Passed |
| /projects/personal-portfolio | Project details | Passed |
| /projects/aws-cloud-lab | Project Not Found | Passed |
| /blog | Article listing | Passed |
| /blog/cloud-learning-journey | Article details | Passed |
| /blog/linux-fundamentals | Article Not Found | Passed |
| /projects/projects/aws-cloud-lab | Global 404 page | Passed |

Invalid slugs were intentionally used to verify
resource-specific error handling.

The application correctly distinguishes between
unrecognised routes and missing content records.

### 16.7 Functional Testing

| Test | Result |
|---|---|
| Project listing rendering | Passed |
| Article listing rendering | Passed |
| Project detail navigation | Passed |
| Article detail navigation | Passed |
| Project technology list rendering | Passed |
| Back to Projects from valid project | Passed |
| Back to Projects from missing project | Passed |
| Back to Blog from valid article | Passed |
| Back to Blog from missing article | Passed |
| Active parent navigation styling | Passed |
| Primary route regression testing | Passed |
| Local direct URL access | Passed |
| Local page refresh | Passed |

### 16.8 Responsive Layout Testing

Manual testing was performed using Chrome
on desktop and at a mobile viewport of 320 × 842px.

| Mobile Test | Result |
|---|---|
| Project listing | Passed |
| Project detail page | Passed |
| Article listing | Passed |
| Article detail page | Passed |
| Project Not Found page | Passed |
| Article Not Found page | Passed |
| Global 404 page | Passed |
| Mobile navigation | Passed |
| Return navigation | Passed |
| Multiline heading readability | Passed |

No visible horizontal clipping occurred
during mobile testing.

### 16.9 Defect Identification and Resolution

During mobile testing, multiline h1 headings
displayed overlapping lines of text.

The issue affected longer project and article
titles at narrow viewport widths.

The global h1 rule in src/index.css was updated
to include the following declaration:

`line-height: 1.2;`

Subsequent mobile testing confirmed that
multiline headings displayed with appropriate
vertical spacing.

### 16.10 Development Troubleshooting

A JSX page component was temporarily placed
inside a TypeScript data file using the .ts
extension.

This caused parsing and compilation errors.

The issue was resolved by restoring the
structured data file and placing the JSX
component inside its corresponding .tsx file.

This reinforced the distinction between
TypeScript data modules and React components.

### 16.11 Browser Console Validation

Chrome Incognito mode was used during
mobile testing.

No visible application runtime errors were
observed in the console during the final tests.

Filtered console messages were not fully inspected.

### 16.12 Code Quality Validation

Executed:

`npm run build && npm run lint`

| Validation | Result |
|---|---|
| TypeScript compilation | Passed |
| Vite production build | Passed |
| ESLint validation | Passed |

### 16.13 Build Metrics

| Metric | Previous | Current |
|---|---|---|
| Modules transformed | 31 | 35 |
| Build duration | 139ms | 142ms |
| HTML bundle | 0.48 kB | 0.48 kB |
| CSS bundle | 16.13 kB | 16.15 kB |
| CSS gzip | 5.88 kB | 5.89 kB |
| JavaScript bundle | 260.94 kB | 263.31 kB |
| JavaScript gzip | 82.94 kB | 83.44 kB |
| Combined CSS and JavaScript gzip | 88.82 kB | 89.33 kB |

The combined compressed CSS and JavaScript
size increased by approximately 0.51 kB (0.57%).

Build duration represents individual local
measurements rather than a formal performance
benchmark.

### 16.14 Technical Knowledge Gained

- Dynamic client-side routing.
- URL parameters and slugs.
- React Router useParams.
- TypeScript interfaces.
- Union types.
- Typed arrays.
- Data-driven rendering.
- Array.map and Array.find.
- Template literals.
- React list keys.
- Conditional rendering.
- Resource-specific error handling.
- Separation of concerns.
- Distinction between .ts and .tsx files.
- CSS line-height.
- Responsive and regression testing.

### 16.15 Outstanding Considerations

- Final visual design of project and article pages.
- Detailed project case study content.
- Blog article content and publication workflow.
- Preventing unintended public exposure of draft articles.
- Bilingual content implementation.
- Production hosting and direct URL configuration.
- Search engine optimisation.
- Further accessibility evaluation.

### 16.16 Version Control

Planned commit message:

`feat: implement dynamic project and article routes`

## 17. Checkpoint 06 — Final Cleanup and Production Validation

**Date:** 10 December 2026

**Status:** Implementation and local validation complete; version control pending.

### 17.1 Objective

Complete the frontend architecture milestone by removing unused
starter assets, refining HTML metadata, validating the production
build and performing final regression testing.

### 17.2 Code and Asset Cleanup

Removed unused Vite starter files and assets:

- `src/App.css`
- `src/assets/hero.png`
- `src/assets/react.svg`
- `src/assets/vite.svg`
- `public/icons.svg`

Removed obsolete CSS selectors from `src/index.css`:

- `#social .button-icon`
- `.counter`

Retained the existing brand colour palette, typography,
heading line-height and shared application layout.

The cleanup reduces unnecessary files and obsolete styling
within the project.

### 17.3 HTML Metadata

Updated the document title in `index.html` to:

`Yasir Mohamed | Aspiring Cloud & IT Professional`

Used the HTML entity `&amp;` to represent the ampersand.

Retained the existing:

- HTML language declaration.
- UTF-8 character encoding.
- Responsive viewport configuration.
- Favicon reference.
- React application entry point.

### 17.4 Production Preview Environment

Validated the compiled application using Vite's local
production preview server.

| Configuration | Value |
|---|---|
| Preview URL | http://localhost:4173 |
| Browser | Google Chrome |
| Browser mode | Incognito |
| Build tool | Vite 8.4.1 |
| Mobile viewport | 390 × 842 CSS pixels |
| Network throttling | None |
| Browser cache during final network test | Disabled |

The production preview serves the compiled application
rather than the development source files.

### 17.5 Desktop Navigation Testing

| Test | Result |
|---|---|
| Home page | Passed |
| About page | Passed |
| Experience page | Passed |
| Projects page | Passed |
| Blog page | Passed |
| Contact page | Passed |
| Brand logo navigation | Passed |

### 17.6 Dynamic Routing and Error Handling

| Test | Result |
|---|---|
| Valid project details route | Passed |
| Valid article details route | Passed |
| Back to Projects navigation | Passed |
| Back to Blog navigation | Passed |
| Project details page refresh | Passed |
| Article details page refresh | Passed |
| Invalid project slug | Passed |
| Invalid article slug | Passed |
| Unknown page route | Passed |
| Invalid project recovery link | Passed |
| Invalid article recovery link | Passed |

Verified that the application displays appropriate
resource-specific error messages and a general
404 Page Not Found interface.

These tests validate client-side error handling.
HTTP 404 response status codes were not verified.

### 17.7 Mobile Responsive Testing

Tested the application using Chrome DevTools with
a viewport of 390 × 842 CSS pixels.

| Test | Result |
|---|---|
| Home page | Passed |
| About page | Passed |
| Experience page | Passed |
| Projects page | Passed |
| Project details page | Passed |
| Blog page | Passed |
| Article details page | Passed |
| Contact page | Passed |
| Mobile menu display | Passed |
| Active navigation styling | Passed |
| Back to Projects navigation | Passed |
| Back to Blog navigation | Passed |

The shared header, navigation, main content and footer
displayed correctly within the tested viewport.

### 17.8 Keyboard Accessibility Testing

Performed manual keyboard accessibility testing
on the production preview.

All seven desktop keyboard accessibility tests passed.

Verified keyboard interaction and visible focus behaviour
during manual testing.

These results represent basic accessibility validation
rather than full WCAG compliance.

### 17.9 Browser Console Validation

Inspected Chrome DevTools during production preview testing.

| Check | Result |
|---|---|
| Visible JavaScript errors | None observed |
| Visible console warnings | None observed |
| Browser-reported issues | None reported |
| Extension content scripts | None detected |

Used Incognito mode to minimise interference from
browser extensions.

### 17.10 Network Request Validation

Performed a fresh homepage load with the browser cache
disabled and no network throttling.

| Resource | HTTP Status | Result |
|---|---|---|
| HTML document | 200 | Passed |
| JavaScript bundle | 200 | Passed |
| CSS stylesheet | 200 | Passed |
| Inter font | 200 | Passed |
| Favicon | 200 | Passed |

#### Network Measurements

| Metric | Result |
|---|---|
| Total requests | 5 |
| Successful requests | 5 |
| Failed requests | 0 |
| Data transferred | 140 kB |
| Total resource size | 338 kB |
| Network finish time | 91 ms |
| DOMContentLoaded | 79 ms |

All requested homepage resources loaded successfully.

These measurements represent a single local production
preview test. They do not establish real-world website
performance or production hosting performance.

### 17.11 Code Quality Validation

Executed the following commands:

`npm run build`

`npm run lint`

| Validation | Result |
|---|---|
| TypeScript compilation | Passed |
| Vite production build | Passed |
| ESLint validation | Passed |

No build or lint errors were reported.

### 17.12 Final Build Metrics

| Metric | Previous | Current |
|---|---|---|
| Modules transformed | 35 | 35 |
| Build duration | 142 ms | 137 ms |
| HTML bundle | 0.48 kB | 0.50 kB |
| CSS bundle | 16.15 kB | 16.08 kB |
| CSS gzip | 5.89 kB | 5.85 kB |
| JavaScript bundle | 263.31 kB | 263.31 kB |
| JavaScript gzip | 83.44 kB | 83.43 kB |
| Combined CSS and JavaScript gzip | 89.33 kB | 89.28 kB |

The combined compressed CSS and JavaScript size
decreased by approximately 0.05 kB.

Build durations represent individual local measurements
rather than a formal performance benchmark.

### 17.13 Technical Knowledge Gained

- Unused asset identification and removal.
- CSS selector cleanup.
- HTML metadata and character entities.
- Git tracked file removal.
- Staging area and working directory management.
- Development and production environment differences.
- Production preview testing.
- Regression testing.
- Dynamic route validation.
- Client-side error handling.
- Responsive design testing.
- Keyboard accessibility testing.
- Browser developer tools.
- HTTP status codes.
- Browser caching.
- Network request inspection.
- Resource transfer and compression.
- DOMContentLoaded measurements.
- Technical documentation and quality assurance.

### 17.14 Outstanding Considerations

The following work remains outside the completed
local frontend architecture validation:

- Final homepage visual design.
- Professional portrait and cloud architecture visual.
- Reusable project and article card design.
- Detailed personal and professional content.
- Project case studies.
- Blog content and publication workflow.
- Preventing public exposure of unpublished drafts.
- Bilingual content implementation.
- Contact functionality.
- Final branding assets and favicon.
- Search engine optimisation.
- Cross-browser and physical device testing.
- Comprehensive accessibility evaluation.
- Production hosting and direct URL configuration.
- Real-world performance testing.

### 17.15 Version Control

Planned commit message:

`feat: finalise frontend architecture and production validation`

The final commit will record the frontend changes,
dynamic routing implementation, obsolete asset removal
and updated technical documentation.

Commit, push and remote verification remain pending.

### 17.16 Milestone Completion Status

| Deliverable | Status |
|---|---|
| Frontend architecture | Complete |
| Page components and routing | Complete |
| Shared application layout | Complete |
| Responsive navigation | Complete |
| Dynamic project routes | Complete |
| Dynamic article routes | Complete |
| Client-side error handling | Complete |
| Code and asset cleanup | Complete |
| Production build validation | Passed |
| ESLint validation | Passed |
| Desktop navigation testing | Passed |
| Mobile navigation testing | Passed |
| Basic keyboard accessibility testing | Passed |
| Homepage network validation | Passed |
| Final documentation review | Pending |
| Git commit | Pending |
| GitHub push | Pending |
| Remote repository verification | Pending |

Milestone 06 will be formally closed after the final
documentation review, successful commit, GitHub push
and remote repository verification.
