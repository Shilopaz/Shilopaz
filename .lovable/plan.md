## Update case study card content on homepage

Replace the hardcoded placeholder text in the case study grid cards with the real headlines and subtitles provided for each client.

### Scope
- `src/data/case-studies.ts` — update `title` and `subtitle` fields for all 5 case studies
- `src/routes/index.tsx` — replace hardcoded "Title" and "Lorem ipsum..." with references to the actual data (`c.title` and `c.subtitle`)

### Content mapping
| Client | New title | New subtitle |
|--------|-----------|------------|
| GlassesUSA | 1-Click Checkout for Returning Users | A streamlined feature that lets returning customers instantly buy new frames using their saved lens history, bypassing the lens selection flow, cart, and the regular checkout process. |
| Maytronics | Designing a new app for pool cleaning robots | An app that connects and controls multiple pool cleaning robots, enhancing the brand experience while enabling seamless purchasing of spare parts and official accessories through an integrated commerce layer. |
| Verlio | AI Agent-Powered Spanish Learning Web App | Web application powered by intelligent agents that deliver a natural, deeply personalized conversational experience tailored to each student's fluency. |
| Lesublet | Sublet platform startup | A web platform for searching and listing sublets, built to support a rapidly growing user base. |
| Lesublet Marketing | Lesublet marketing and social media | Creating a unified design language for use across the web app, marketing campaigns, and social media platforms. |

### Notes
- Updating the data file means case study detail pages also get the new copy automatically.
- The card layout stays the same (logo centered, text pinned to bottom).