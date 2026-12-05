# ADR-001 — Homepage Visual Design

## Decision Information

| Item | Details |
|---|---|
| Decision ID | ADR-001 |
| Project | Project 001 — Personal Cloud & IT Portfolio |
| Author | Yasir Mohamed |
| Decision date | 4 December 2026 |
| Status | Accepted |
| Category | UI/UX Design |

## 1. Context

The portfolio requires a professional visual identity that supports my career development in Cloud and IT.

The homepage needs to communicate my technical interests, present practical projects and establish a recognisable personal brand.

Several visual approaches were considered before selecting the final design direction.

## 2. Decision Requirements

The selected approach should:

- Support a technology-focused professional identity.
- Showcase practical technical projects.
- Provide a positive user experience.
- Be suitable for desktop and mobile devices.
- Support accessibility and website performance.
- Remain achievable within the MVP development timeline.
- Allow future improvements.

## 3. Alternatives Considered

### Option A — Interactive Project Carousel

Display featured technical projects through an interactive carousel.

Advantages:

- Highlights practical technical experience.
- Allows visitors to explore multiple projects.
- Can be expanded as new projects are completed.

Disadvantages:

- Requires additional interactive functionality.
- Requires accessibility and mobile testing.
- Initially limited by the number of completed projects.

### Option B — Professional Portrait

Use a professional photograph as the primary homepage visual.

Advantages:

- Establishes a personal identity.
- Creates a professional introduction.
- Relatively simple to implement.

Disadvantages:

- Provides limited evidence of technical skills.
- Places less emphasis on Cloud and IT projects.

### Option C — Animated Cloud Architecture

Use an animated cloud infrastructure illustration as the primary homepage visual.

Advantages:

- Communicates a Cloud and IT focus.
- Creates a distinctive technology-oriented design.
- Provides opportunities to explain cloud concepts visually.

Disadvantages:

- Increases development complexity.
- May affect website performance.
- Requires accessibility considerations for animation.

### Option D — Hybrid Approach

Combine the useful elements of the previous options across the website.

Advantages:

- Balances technical experience and personal identity.
- Provides flexibility for future development.
- Supports detailed technical project presentations.
- Allows complex features to be introduced gradually.

Disadvantages:

- Requires consistent design across multiple sections.
- Increases the overall design scope.
- Requires careful prioritisation during MVP development.

## 4. Options Comparison

| Criteria | Carousel | Portrait | Cloud Architecture | Hybrid |
|---|---|---|---|---|
| Technical project visibility | High | Low | Medium | High |
| Personal identity | Medium | High | Low | High |
| Development complexity | Medium | Low | High | Medium to High |
| Future scalability | High | Medium | Medium | High |
| MVP suitability | High | High | Medium | High if phased |

This comparison represents a qualitative design assessment rather than measured test results.

## 5. Final Decision

I initially selected animated cloud architecture as the homepage visual.

After reviewing the alternatives, I approved Option D — Hybrid Approach.

The planned implementation includes:

- An interactive project carousel on the homepage.
- A professional portrait within the About page.
- Technical architecture diagrams within project pages.
- Cloud-related visual elements where appropriate.
- Advanced animations introduced through future iterations.

## 6. Decision Rationale

The hybrid approach provides a balance between professional identity, technical evidence and future scalability.

It allows the portfolio to focus on practical Cloud and IT projects while also presenting my qualifications, professional experience and personal background.

The approach supports Agile development by allowing individual features to be implemented and improved incrementally.

## 7. Consequences

### Positive Consequences

- Clearer presentation of technical projects.
- Consistent professional identity.
- Greater flexibility for future improvements.
- Opportunities to demonstrate different technical skills.

### Negative Consequences

- Additional design and development work.
- More components requiring testing.
- Potential delays if optional features are not prioritised.

## 8. Risk Mitigation

- Prioritise essential MVP functionality.
- Use reusable React components.
- Test responsive layouts.
- Provide accessible carousel controls.
- Avoid unnecessary animations.
- Optimise images and visual assets.
- Introduce advanced features incrementally.

## 9. Implementation Status

- Design decision: Accepted.
- Technical implementation: Pending.
- Accessibility testing: Pending.
- Performance testing: Pending.
- Deployment: Pending.

## 10. AI-Assisted Decision-Making

ChatGPT was used to explore design alternatives, compare advantages and disadvantages, and assist with documenting the decision.

I reviewed the alternatives and approved the final design direction.

## 11. Related Documentation

- [Stage 01 — Project Planning](../01-project-planning.md)
- [Stage 02 — Foundation & Design](../02-foundation-and-design.md)
- [Project README](../../README.md)
