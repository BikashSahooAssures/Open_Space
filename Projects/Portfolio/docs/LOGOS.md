# Homepage tool logos

Edit `frontend/src/data/tools.ts` to add, remove or reorder logos. Each entry
contains its name, category, official website, accent color and optional status.
The component is `frontend/src/sections/ToolShowcase.tsx`; its styles are in the
adjacent `tool-showcase.css`. SVG files are served locally from `public/logos`.

Playwright and Behave appear in the unified toolkit without separate learning
or working-knowledge rows, as requested by the owner. Jenkins and Excel were requested by the
owner for the visual update, but are not in the supplied resume; they are marked
**Additional tool**, without adding professional experience or proficiency claims.

## Asset provenance

- Python, Selenium, Playwright, Postman, Pytest, VS Code, GitHub, GitLab,
  PostgreSQL, Jira and Jenkins: [Devicon](https://github.com/devicons/devicon).
  MIT license is included in `public/logos/DEVICON-LICENSE.txt`.
- Apache JMeter and Excel: [Simple Icons 11.15.0](https://github.com/simple-icons/simple-icons/tree/11.15.0).
  CC0 notice is included in `public/logos/SIMPLE-ICONS-LICENSE.txt`.
- ZAP lightning mark: [ZAP website source](https://github.com/zaproxy/zaproxy-website/blob/main/site/layouts/partials/svg/download/watermark-logo.svg).
  Repository license is included in `public/logos/ZAP-LICENSE.txt`. The watermark
  opacity is changed to 1 so the mark is readable at icon size.
- ChatGPT (OpenAI mark), Codex and Claude Code: [Lobe Icons](https://github.com/lobehub/lobe-icons).
  The MIT notice is included in `public/logos/LOBE-ICONS-LICENSE.txt`.

`public/logos/sources.json` records download URLs and original source hashes.
Monochrome SVGs are rendered using CSS masks with theme-appropriate colors.
Other logos retain their original colors. Logos identify their respective tools;
they do not imply endorsement. Brand marks remain their owners' property.

No logo CDN, icon font, new dependency, or runtime network request is required.
