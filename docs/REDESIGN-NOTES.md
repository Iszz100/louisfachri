# Security workspace redesign

> Catatan historis sebelum rilis. Screenshot dan laporan Lighthouse di `artifacts/visual-review/` disimpan lokal dan sengaja tidak disertakan dalam repository; tautan artefak hanya tersedia pada workspace QA.
Implemented locally; no commit, push, or production deployment performed.

## Design references

- https://ezzar.my.id/ — developer identity, terminal vocabulary, structured experience and skills.
- https://dimasc.tf/ — workspace navigation and distinct areas for work, achievements, and personal journey.

The implementation keeps the existing React/Vite/Tailwind/Framer Motion stack and uses an original security workspace composition without a 3D runtime.

## Changed files

- `src/sections/HeroSection.jsx`: uppercase identity, security workspace portrait label, cybersecurity-first role, Blue Team/SOC/network/Linux focus.
- `src/pages/HomePage.jsx`: integrate workspace, skills, Wazuh, network lab, achievements, and experience anchors.
- `src/components/layout/Navbar.jsx`: active-section mapping for new anchors.
- `src/sections/ExperienceSection.jsx`: complete 2023–2026 learning timeline, expandable milestones, PKL activities, environment, learning outcomes, project links.
- `src/pages/CertificationsPage.jsx`: stable certificate anchors for achievement links.
- `src/index.css`: editorial split layouts, restrained green/cyan surfaces, terminal, skills matrix, network flow, achievement cards, responsive and reduced-motion styles.

## New files

- `src/sections/WorkspaceSection.jsx`: local interactive terminal, command shortcuts, bounded history, safe text output, project/certificate counts derived from data, workspace navigation.
- `src/sections/SkillsMatrix.jsx`: four filterable skill categories, experience labels, descriptions and supporting project links.
- `src/sections/WazuhSection.jsx`: explicitly labelled study illustration with authentication, endpoint and MITRE ATT&CK scenarios.
- `src/sections/NetworkLabSection.jsx`: keyboard-operable conceptual traffic flow, node explanations, management separation, original topology preview.
- `src/sections/AchievementsSection.jsx`: six real CTF highlights derived from certifications.js, certificate previews and archive links.
- `src/test/Workspace.test.jsx`: five interaction tests.
- `docs/REDESIGN-NOTES.md`: this implementation and validation record.

## Validation

- `npm run build`: passed.
- `npm run lint`: passed.
- `npm test`: 26 tests passed, including 21 existing regression tests.
- `git diff --check`: passed.
- Chromium layout checks at 1920, 1366, 768, 390 and 360 px: no horizontal overflow detected.
- Visual inspection: hero, workspace, expertise, Wazuh, network flow, achievements, experience and contact; desktop and mobile states.
- Browser interactions: terminal commands, skill filtering/disclosure, Wazuh scenario changes, network selection with Enter, topology preview, certificate preview and archive link, mobile menu and Escape.
- Browser routes: home, /projects, /sertifikasi, unknown-route 404. No JavaScript errors observed.
- CV URL returned HTTP 200 with application/pdf.
- Existing SEO metadata, structured data, Open Graph/Twitter tags, sitemap, robots, routing, project galleries, assets, certificates and contact preserved.
- No application dependencies added. Browser/formatter tooling installed outside the repository under /tmp.
- No field Core Web Vitals claim: production metrics were not measured for this local version.

## Content boundaries

Wazuh experience is based on existing profile, domains and experience data. No Wazuh screenshots were identified in the documented project galleries. The new console is labelled as an illustration, has no live endpoints, and claims no production deployment or detection counts. Supply redacted original screenshots and lab notes to replace it with a documented case study.

The OPNsense diagram is conceptual, based on the original topology and existing interface/bridge/Suricata documentation. Suricata is a function within OPNsense, not a separate physical appliance. No IP addresses or subnets are inferred.

PKL organization name and start/end dates are not available in experience.js. Existing “Praktik Kerja Lapangan / Saat ini” wording is retained. Supply those details if they should be published. No employer, dates, new awards, production incidents, or skill percentages have been invented.
