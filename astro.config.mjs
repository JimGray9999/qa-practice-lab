// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeGalaxy from 'starlight-theme-galaxy';

// GitHub Pages serves a project site at https://<user>.github.io/<repo>/.
// The deploy workflow sets SITE and BASE_PATH, so renaming the repo needs no code change.
const site = process.env.SITE ?? 'http://localhost:4321';
const base = process.env.BASE_PATH ?? '/';
const repoUrl = process.env.REPO_URL ?? 'https://github.com/JimGray9999/qa-practice-lab';

export default defineConfig({
  site,
  base,
  integrations: [
    starlight({
      title: 'QA Practice Lab',
      description:
        'Free, hands-on software testing lessons aligned with the ISTQB Foundation Level syllabus, practiced on public demo sites.',
      social: [{ icon: 'github', label: 'GitHub', href: repoUrl }],
      editLink: { baseUrl: `${repoUrl}/edit/main/` },
      customCss: ['./src/styles/custom.css'],
      plugins: [starlightThemeGalaxy()],
      sidebar: [
        { label: 'Start here', items: [{ label: 'Welcome', link: '/' }, { slug: 'roadmap' }] },
        {
          label: 'Hands-on: Sauce Demo',
          items: [
            { slug: 'modules/sauce-demo/01-explore-the-app' },
            { slug: 'modules/sauce-demo/02-design-tests' },
            { slug: 'modules/sauce-demo/03-automate-with-playwright' },
          ],
        },
        {
          label: 'Foundations: ISTQB CTFL',
          items: [
            { slug: 'foundations' },
            { slug: 'foundations/01-fundamentals' },
            { slug: 'foundations/02-lifecycle' },
            { slug: 'foundations/03-static-testing' },
            { slug: 'foundations/04a-black-box' },
            { slug: 'foundations/04b-white-box-experience-collaboration' },
            { slug: 'foundations/05a-planning' },
            { slug: 'foundations/05b-risk-monitoring-defects' },
            { slug: 'foundations/06-tools' },
            { slug: 'foundations/practice-exam' },
          ],
        },
        { label: 'About', items: [{ slug: 'about/attribution' }] },
      ],
    }),
  ],
});
