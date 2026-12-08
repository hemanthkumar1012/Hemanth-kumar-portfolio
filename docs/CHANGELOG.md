# Changelog

## [Revision 3] - 2026-12-08

### Added
- `portfolio-v3.html`: new schematic design (drafting-paper light theme, cyanotype dark theme)
- Interactive agent request path in the hero, modelled on AgentGuard's enforcement order, with approve/reject and a real SHA-256 audit chain (verify and tamper demo)
- Projects drawn as request flows, with filters for agents, security, retrieval/evaluation and full stack
- Live archive of every public repository from the GitHub API, with a saved copy as fallback
- Parts list computed from the stacks of projects and internships
- `MEDIA` slots for Higgsfield (or any) images and videos

### Changed
- `index.html` now redirects to `portfolio-v3.html`; `portfolio-v2.html` is kept unchanged
- B.Tech CGPA updated to 8.0; experience now lists Last Minutes Deal, Cognifyz and CodeAlpha

## [Advanced] - 2026-10-21

### Added
- Full SEO meta tags, Open Graph, Twitter cards
- robots.txt + sitemap.xml
- MIT License, Code of Conduct, Security & Contributing docs
- Design system, performance & accessibility documentation
- Expanded README and commit log

### Improved
- Index redirects cleanly to the polished portfolio-v2 experience
- Project data structure ready for dynamic rendering
- Documentation structure for future maintainers

### Notes
- Core visual experience lives in `portfolio-v2.html`
- Pure HTML/CSS/JS — no build step required
