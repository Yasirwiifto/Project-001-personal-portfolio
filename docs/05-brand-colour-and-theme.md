
# Brand Colour and Theme

## 1. Document Information

| Field | Details |
|---|---|
| Project | Project 001 – Personal Portfolio |
| Author | Yasir Mohamed |
| Version | 1.0 |
| Date | 8 December 2026 |
| Status | Implemented and tested locally |
| Implementation File | src/index.css |

## 2. Overview

This document defines the colour palette, visual theme,
CSS implementation and testing results for the personal
portfolio website.

The visual identity reflects the project's focus on
cloud computing, IT infrastructure and technology.

## 3. Design Objectives

- Establish a consistent visual identity.
- Use a modern, technology-focused colour palette.
- Maintain readable text and clear visual hierarchy.
- Support a consistent experience across devices.
- Improve maintainability through reusable CSS variables.
- Establish a foundation for future frontend components.

## 4. Theme Configuration

The website uses a default dark theme with a turquoise
accent colour.

| Design Element | Decision |
|---|---|
| Primary Theme | Dark |
| Accent Colour | Turquoise |
| Primary Font | Inter Variable |
| Technical Font | JetBrains Mono Variable |
| Theme Behaviour | Independent of system preference |
| Light Theme | Not implemented in this version |

## 5. Brand Colour Palette

| Colour | CSS Variable | Hex Value | Purpose |
|---|---|---|---|
| Primary Background | --bg | #0d1117 | Main website background |
| Body Text | --text | #8b949e | Supporting text |
| Heading Text | --text-h | #e6edf3 | Headings and important content |
| Border | --border | #2e303a | Component boundaries |
| Code Background | --code-bg | #161e27 | Technical content and code blocks |
| Brand Accent | --accent | #4cc9c0 | Interactive elements and highlights |

## 6. Supporting Colours

| CSS Variable | Value |
|---|---|
| --accent-bg | rgba(76, 201, 192, 0.15) |
| --accent-border | rgba(76, 201, 192, 0.5) |
| --social-bg | rgba(47, 48, 58, 0.5) |

These supporting colours provide transparency for
interactive elements, borders and component backgrounds.

## 7. CSS Implementation

The project defines its global colour variables inside
the :root selector in src/index.css.

```css
:root {
  --text: #8b949e;
  --text-h: #e6edf3;
  --bg: #0d1117;
  --border: #2e303a;
  --code-bg: #161e27;
  --accent: #4cc9c0;
  --accent-bg: rgba(76, 201, 192, 0.15);
  --accent-border: rgba(76, 201, 192, 0.5);
  --social-bg: rgba(47, 48, 58, 0.5);

  --shadow:
    rgba(0, 0, 0, 0.4) 0 10px 15px -3px,
    rgba(0, 0, 0, 0.25) 0 4px 6px -2px;

  color-scheme: dark;
  color: var(--text);
  background: var(--bg);
}
```

This example shows the theme-related declarations.
The complete stylesheet also contains typography
and other global styling rules.

## 8. Theme Behaviour

The previous implementation used the
prefers-color-scheme media query to switch colours
according to the visitor's system preference.

The updated implementation:

- Defines the dark palette directly inside :root.
- Removes the conditional dark-theme media query.
- Sets color-scheme to dark.
- Preserves the existing typography configuration.
- Applies the social icon filter outside the media query.

```css
#social .button-icon {
  filter: invert(1) brightness(2);
}
```

This configuration maintains the dark theme when
visitors use either light or dark system preferences.

## 9. Design Rationale

### Dark Theme

The dark theme supports the technology-focused visual
identity and provides a consistent background for
technical content and future cloud architecture visuals.

### Turquoise Accent

Turquoise provides a distinctive visual accent for
links, buttons, highlights and interactive components.

### CSS Custom Properties

CSS custom properties centralise colour definitions.

This approach improves consistency, reduces repeated
colour values and simplifies future design changes.

## 10. Testing and Quality Assurance

| Test | Result |
|---|---|
| Brand colour verification | Passed |
| Default dark theme | Passed |
| Emulated light system preference | Passed |
| Emulated dark system preference | Passed |
| Browser viewport check at 780 x 842 | Passed |
| Browser computed CSS verification | Passed |
| Typography preservation | Passed |
| TypeScript compilation | Passed |
| Production build | Passed |
| ESLint verification | Passed |
| Git diff review | Passed |
| Repository cleanup | Passed |

### Production Build

Command:

```bash
npm run build
```

Result: Successful.

The TypeScript compiler and Vite completed the
production build without reporting errors.

### Code Quality

Command:

```bash
npm run lint
```

Result: Successful.

ESLint completed without reporting errors or warnings.

### Version Control Review

Commands:

```bash
git status
git diff -- src/index.css
```

Result: Successful.

The Git diff confirmed the intended theme changes.
Two empty files created during an accidental terminal
paste were identified, inspected and removed.

## 11. Accessibility Considerations

The colour palette aims to provide readable text
and clear visual hierarchy.

Formal accessibility testing remains outstanding,
including:

- WCAG colour contrast verification.
- Keyboard navigation.
- Focus indicator visibility.
- Screen reader compatibility.
- Interactive component accessibility.

The current implementation does not claim full
WCAG compliance.

## 12. Future Improvements

- Complete accessibility testing.
- Test the generated production build in a browser.
- Expand responsive testing across screen sizes.
- Apply the brand palette to frontend components.
- Develop the cloud architecture hero visual.
- Establish reusable component styling.
- Consider an optional light theme in a future version.

## 13. Related Documentation

- [Project Planning](01-project-planning.md)
- [Foundation and Design](02-foundation-and-design.md)
- [Development Environment](03-development-environment.md)
- [Brand Typography](04-brand-typography.md)

## 14. Conclusion

The project has established its initial brand colour
palette and default dark theme.

The implementation provides a consistent and
maintainable visual foundation for future frontend
development.

Local implementation and initial verification are
complete. Formal accessibility testing, production
browser testing and deployment remain outstanding.
