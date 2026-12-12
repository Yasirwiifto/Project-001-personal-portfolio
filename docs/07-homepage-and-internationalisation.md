
# Milestone 07 — Homepage Design and Internationalisation

## 1. Milestone Overview

| Property | Details |
|---|---|
| Project | Project 001 — Personal Portfolio |
| Project Owner | Yasir Mohamed |
| Milestone | 07 |
| Status | In Progress |
| Development Approach | Agile |
| Latest Testing Date | 12 December 2026 |
| Version Control | Git and GitHub |
| Branch | main |

## 2. Objectives

The objectives of this milestone are to:

- Implement bilingual support for English and Somali.
- Establish a scalable internationalisation architecture.
- Implement language-specific URLs.
- Develop a responsive and accessible language switcher.
- Maintain consistent navigation across both languages.
- Implement language preference persistence.
- Design and develop the homepage.
- Validate functionality, accessibility and responsiveness.
- Maintain professional technical documentation.

## 3. Architecture Decisions

| Decision | Selected Approach |
|---|---|
| Internationalisation library | i18next |
| React integration | react-i18next |
| Default language | British English |
| Supported languages | English and Somali |
| English locale | en-GB |
| Somali locale | so |
| Translation format | JSON |
| Routing | React Router |
| Translation approach | Manual translation |
| Text direction | Left-to-right |
| Application architecture | Single codebase |
| Header layout | Centred navigation — Option A |
| Language preference storage | localStorage — planned |

The URL determines the active language. Language preference
persistence will be implemented in a subsequent checkpoint.

## 4. Internationalisation Dependencies

The project introduced the following dependencies:

| Package | Version | Purpose |
|---|---|---|
| i18next | 27.2.12 | Internationalisation engine |
| react-i18next | 18.0.3 | React integration |
| html-parse-stringify | 4.0.1 | Transitive dependency |

The dependency installation reported zero known vulnerabilities
at the time of installation.

The direct internationalisation dependencies require Node.js
version 22 or later.

An optional fsevents installation script remained unapproved.
This did not prevent the application from building.

## 5. Translation Resources

The internationalisation directory uses the following structure:

    src/
    └── i18n/
        ├── index.ts
        └── locales/
            ├── en-GB.json
            └── so.json

The configuration establishes British English as the initial
and fallback language.

Translation resources are currently bundled with the application.

### 5.1 Translation Resource Validation

| Validation | Result |
|---|---|
| English JSON syntax | PASS |
| Somali JSON syntax | PASS |
| English translation keys | 19 |
| Somali translation keys | 19 |
| Missing English keys | 0 |
| Missing Somali keys | 0 |
| Translation key parity | PASS |

These results apply to the initial translation resource scope.
Full page content translation remains outstanding.

## 6. Multilingual Routing

The application supports language-prefixed routes.

| Page | English | Somali |
|---|---|---|
| Home | /en | /so |
| About | /en/about | /so/about |
| Experience | /en/experience | /so/experience |
| Projects | /en/projects | /so/projects |
| Project Details | /en/projects/:slug | /so/projects/:slug |
| Blog | /en/blog | /so/blog |
| Article Details | /en/blog/:slug | /so/blog/:slug |
| Contact | /en/contact | /so/contact |

### 6.1 Routing Architecture

The implementation introduced:

- A central supported-language configuration.
- A custom useLanguage React hook.
- A shared LanguageLayout component.
- Nested multilingual routes.
- Legacy URL redirects.
- Language-aware internal navigation.
- Unsupported-language handling.
- Dynamic document language updates.

Legacy routes currently redirect to their English equivalents.

## 7. Language-Aware Navigation

Internal navigation preserves the active language.

The implementation applies language-aware routing to:

- Header brand link.
- Main navigation.
- Footer contact link.
- Project listing links.
- Project detail recovery links.
- Blog listing links.
- Article detail recovery links.

This approach avoids duplicating page components for each language.

## 8. Language Switcher

The language switcher provides two options:

- EN — English.
- SO — Somali.

The implementation supports:

- Active-language indication.
- Preservation of the current page.
- Preservation of URL query parameters and fragments.
- Keyboard navigation.
- Accessible language labels.
- Language-specific link attributes.

The language switcher uses React Router links rather than
reloading the entire application.

## 9. Responsive Header Design

The project selected Option A — Centred Navigation.

### 9.1 Desktop Layout

- Brand positioned on the left.
- Main navigation positioned centrally.
- Language switcher positioned on the right.

### 9.2 Mobile Layout

- Brand remains visible.
- Language switcher remains accessible.
- Main navigation uses a collapsible menu.
- Active navigation and language indicators remain visible.
- The menu closes after navigation.

The implementation maintains the existing dark theme,
turquoise accent and brand typography.

## 10. Browser Testing and Validation

### 10.1 Testing Environment

| Property | Details |
|---|---|
| Testing Date | 12 December 2026 |
| Browser | Google Chrome Incognito |
| Environment | Local production preview |
| Base URL | http://localhost:4173 |
| Standard Mobile Viewport | 390 × 842 CSS pixels |
| Narrow Mobile Viewport | 320 × 842 CSS pixels |
| Network Cache | Disabled during network inspection |
| Network Throttling | None |
| Testing Method | Manual and programmatic validation |

### 10.2 Functional Testing

| Testing Area | Result |
|---|---|
| English navigation | PASS |
| Somali navigation | PASS |
| Language switching | PASS |
| Multilingual routing | PASS |
| Legacy redirects | PASS |
| Dynamic project routes | PASS |
| Dynamic article routes | PASS |
| Active language indication | PASS |
| Mobile navigation | PASS |

### 10.3 Error Handling

The application was tested against unsupported languages,
unknown pages and invalid project and article identifiers.

| Test Route | Result |
|---|---|
| /fr | PASS |
| /fr/about | PASS |
| /en/unknown-page | PASS |
| /so/unknown-page | PASS |
| /en/projects/invalid-project | PASS |
| /so/projects/invalid-project | PASS |
| /en/blog/invalid-article | PASS |
| /so/blog/invalid-article | PASS |

All six manually tested error recovery navigation checks passed.

These results validate client-side error handling.
They do not establish server-side HTTP 404 response behaviour.

### 10.4 Narrow-Screen Horizontal Overflow

Programmatic validation compared the document client width
with the document scroll width.

| Configuration | Viewport | Content Width | Result |
|---|---:|---:|---|
| English — Menu Closed | 320 px | 320 px | PASS |
| English — Menu Open | 320 px | 320 px | PASS |
| Somali — Menu Closed | 320 px | 320 px | PASS |
| Somali — Menu Open | 320 px | 320 px | PASS |

No document-level horizontal overflow occurred in the four
tested configurations.

The brand name wrapped onto two lines without visible clipping.

## 11. Accessibility Testing

### 11.1 Keyboard Accessibility

| Test Group | Result |
|---|---|
| Closed-menu keyboard navigation | PASS |
| Open-menu keyboard navigation | PASS |
| Escape key and focus restoration | PASS |
| Keyboard language switching | PASS |

Total test groups: 4
Passed: 4
Failed: 0

The project owner manually confirmed the results.

### 11.2 Reduced-Motion Validation

Chrome DevTools was used to emulate the reduced-motion
accessibility preference.

The following JavaScript inspected the browser preference
and the computed transition duration:

    ({
      reducedMotion: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches,
      transitionDuration: getComputedStyle(
        document.querySelector('.language-option')
      ).transitionDuration
    })

| Condition | Preference | Transition Duration | Result |
|---|---|---|---|
| Reduced motion enabled | true | 0s | PASS |
| Reduced motion disabled | false | 0.15s, 0.15s | PASS |

The browser disabled transitions on the tested language option
when reduced motion was enabled and restored them when disabled.

This validation does not establish reduced-motion compliance
for every future animated component.

## 12. Console and Network Inspection

### 12.1 Console Runtime Validation

Chrome DevTools retained Console messages during navigation.

The following page and language combinations were tested:

| Page | English | Somali |
|---|---|---|
| Home | PASS | PASS |
| About | PASS | PASS |
| Experience | PASS | PASS |
| Projects | PASS | PASS |
| Blog | PASS | PASS |
| Contact | PASS | PASS |

| Metric | Result |
|---|---|
| Tested combinations | 12 |
| Passed combinations | 12 |
| Visible JavaScript errors | 0 |
| Visible runtime warnings | 0 |
| Reported DevTools issues | 0 |

The results apply to the observed testing session.

### 12.2 Initial Network Resource Loading

The application was refreshed at:

http://localhost:4173/so

| Resource | HTTP Status | Transferred Size | Duration |
|---|---:|---:|---:|
| HTML | 200 | 0.8 kB | 52 ms |
| JavaScript | 200 | 102 kB | 68 ms |
| CSS | 200 | 6.5 kB | 24 ms |
| Inter Font | 200 | 48.6 kB | 10 ms |
| Favicon | 200 | 1.8 kB | 4 ms |

### 12.3 Network Performance Metrics

| Metric | Observed Result |
|---|---|
| Total Requests | 5 |
| Successful Requests | 5 |
| Failed Requests | 0 |
| Transferred Data | 160 kB |
| Total Resource Size | 400 kB |
| DOMContentLoaded | 194 ms |
| Network Finish Time | 221 ms |

These measurements represent local production-preview testing.
They do not establish real-world cloud performance.

### 12.4 Language-Switching Network Validation

The network log was inspected during language switching
without intentionally refreshing the application.

| Resource | HTTP Status | Size | Duration |
|---|---:|---:|---:|
| favicon.svg | 200 | 1.8 kB | 57 ms |
| favicon.svg | 200 | 1.8 kB | 9 ms |
| favicon.svg | 200 | 1.8 kB | 38 ms |

Total additional requests: 3
Total additional transferred data: 5.4 kB
Failed requests: 0

The supplied network log contained no additional HTML,
JavaScript, CSS or translation resource requests.

Assessment: Functional pass with a minor favicon exception.

The original expectation of zero additional requests was not
fully met. The exact cause of the favicon requests has not
been established.

### 12.5 Production Build and Lint Validation

The final responsive header implementation underwent
production build and lint validation on 12 December 2026.

| Metric | Result |
|---|---|
| Vite Version | 8.4.1 |
| Modules Transformed | 66 |
| Build Duration | 163 ms |
| HTML Size | 0.50 kB |
| Compressed HTML | 0.33 kB |
| CSS Size | 17.93 kB |
| Compressed CSS | 6.34 kB |
| JavaScript Size | 324.07 kB |
| Compressed JavaScript | 102.67 kB |
| Combined Compressed CSS and JavaScript | 109.01 kB |
| TypeScript Compilation | PASS |
| Production Build | PASS |
| ESLint Validation | PASS |
| Reported Build Errors | 0 |
| Reported Lint Errors | 0 |
| Reported Lint Warnings | 0 |

#### Bundle Size Comparison

| Asset | Previous Build | Current Build | Change |
|---|---:|---:|---:|
| CSS | 16.08 kB | 17.93 kB | +1.85 kB |
| Compressed CSS | 5.85 kB | 6.34 kB | +0.49 kB |
| JavaScript | 324.07 kB | 324.07 kB | 0 kB |
| Compressed JavaScript | 102.67 kB | 102.67 kB | 0 kB |

The responsive header implementation increased the CSS
bundle size without increasing the reported JavaScript
bundle size.

The production build and lint checks completed successfully.

These results establish local build and code-quality
validation, not production hosting performance.


## 13. Known Limitations and Exceptions

- Full English and Somali page translations remain incomplete.
- Language preference persistence remains outstanding.
- Final homepage design remains outstanding.
- Physical mobile-device testing remains outstanding.
- Cross-browser testing remains outstanding.
- Full accessibility compliance has not been established.
- Screen-reader testing remains outstanding.
- Production hosting and direct URL handling require validation.
- Real-world performance requires testing after deployment.
- The default favicon requires replacement with final branding.
- Additional favicon requests occurred during language switching.

No blocking defects were identified in the completed tests.

## 14. Git Version Control History

The following commits record the implementation progress
of Milestone 07.

| Commit | Description |
|---|---|
| 5a17e60 | feat(i18n): configure English and Somali translation resources |
| 40da3f7 | feat(routing): implement multilingual routes and language-aware navigation |
| 2fd76ec | feat(i18n): implement bilingual language switcher |
| f69b782 | feat(ui): implement responsive multilingual header layout |

### 14.1 Repository Status

The Git status inspection on 12 December 2026 confirmed:

- Active branch: main.
- Local HEAD: f69b782.
- Locally recorded origin/main: 2fd76ec.
- Local branch ahead by one commit.
- No staged changes.
- No uncommitted tracked changes.
- Milestone 07 documentation remained untracked.

### 14.2 Responsive Header Commit Validation

| Property | Result |
|---|---|
| Commit Hash | f69b782 |
| Files Changed | 1 |
| Insertions | 107 |
| Deletions | 10 |
| Selective Staging | PASS |
| Whitespace Validation | PASS |
| Local Commit Creation | PASS |
| Remote Synchronisation | Pending |

### 14.3 Pending Version Control Tasks

- Complete the documentation update.
- Stage and validate the documentation.
- Create a separate documentation commit.
- Push both local commits to GitHub.
- Independently verify remote repository synchronisation.

### 14.4 Version Control Strategy

The project follows a structured Git workflow:

1. Implement a defined change.
2. Review the implementation.
3. Perform functional and technical validation.
4. Stage the relevant files.
5. Inspect the staged changes.
6. Create a descriptive commit.
7. Push the commit to GitHub.
8. Verify repository synchronisation.

Implementation and documentation changes are committed
separately to maintain a clear and traceable development history.

## 15. Outstanding Implementation Tasks

- [x] Architecture planning
- [x] Repository verification
- [x] Internationalisation dependency installation
- [x] Translation directory structure
- [x] i18next configuration and integration
- [x] Initial English and Somali translation resources
- [ ] Multilingual routing checkpoint formal closure
- [ ] Language persistence and further accessibility
- [ ] Homepage design and implementation
- [ ] Final bilingual and responsive testing
- [ ] Complete technical documentation
- [ ] Final repository synchronisation and milestone closure

## 16. Current Milestone Assessment

The multilingual routing architecture, language switcher and
responsive header have undergone functional, responsive,
keyboard accessibility, reduced-motion, Console and network
testing.

The observed results support progressing to the next
implementation checkpoint after completing the remaining
pre-commit validation.

Milestone 07 remains in progress.

Final milestone approval will follow completion of the
remaining implementation, testing and documentation tasks.
