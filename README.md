# Hemanth Kumar — Portfolio

**Live site:** [hemanthkumar1012.github.io/Hemanth-kumar-portfolio](https://hemanthkumar1012.github.io/Hemanth-kumar-portfolio/)

Portfolio of V. Hemanth Kumar, B.Tech CSE (2027): AI agents, runtime security, retrieval and evaluation, and full-stack products.

## What is on the page (`portfolio-v3.html`)

- **Agent request path (hero).** Pick a request, or type one, and watch it pass through identity, data inspection, risk score, policy, human approval, scoped credential, tool run and audit. The order follows [AgentGuard](https://github.com/hemanthkumar1012/agentguard). Refunds stop for the visitor to approve or reject. Every decision goes into an audit chain hashed with real SHA-256 in the browser, with buttons to verify the chain and to tamper with an old entry.
- **Projects drawn as they run.** Each project shows its request flow, with check and approval gates marked, plus filters.
- **Live repository archive.** Pulled from the GitHub API on page load, newest activity first, with a saved copy if the API is rate-limited.
- **Parts list.** Tool counts computed from the project and internship stacks on the page.
- Experience, education timeline, hackathons, certificates, contact.
- Light drafting-paper theme and a cyanotype dark theme (follows the system setting), keyboard focus styles, reduced-motion support.

No framework and no build step: one HTML file with inline CSS and JavaScript.

## Adding images or video (Higgsfield or anything else)

Open `portfolio-v3.html`, find `const MEDIA` near the top of the script, and paste a link or a file path:

```js
const MEDIA = {
  hero: { src: "assets/media/showreel.mp4", caption: "Made with Higgsfield" },
  projects: { agentguard: "assets/media/agentguard.webp", nyna: "" /* … */ }
};
```

- `.mp4`, `.webm` and `.mov` play muted on loop; anything else is shown as an image.
- Empty strings stay hidden, so the page looks complete with no media.
- Keep files small (WebP images, short compressed clips) and put them in `assets/media/`.

## Editing content

- Featured projects: the `PROJECTS` array in the script.
- Archive descriptions and live links: the `DESC` map; repositories to leave out: `HIDE`.
- Experience, journey and contact: plain HTML in the page.

## Local development

Open `portfolio-v3.html` in a browser. The archive falls back to the saved copy when opened from `file://`, because GitHub's API needs a web origin.

`portfolio-v2.html` now redirects to `portfolio-v3.html`, so old links on resumes and profiles open the new design. The previous design is kept as `portfolio-v2-old.html`.

---

[GitHub](https://github.com/hemanthkumar1012) · [LinkedIn](https://www.linkedin.com/in/v-hemanth-kumar-yadav/) · [Email](mailto:hemanthkumaryadav13@gmail.com)
