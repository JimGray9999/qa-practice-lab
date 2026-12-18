# QA Practice Lab

A free, open learning site for software testing. Lessons follow the structure of the ISTQB® Certified Tester
Foundation Level syllabus (v4.0.1) and put it into practice on public demo apps, starting with
[Sauce Demo](https://www.saucedemo.com/). Each hands-on lab goes from exploration, to designed test cases, to
Playwright automation in TypeScript.

> Independent and non-commercial. Not an accredited ISTQB course and not affiliated with ISTQB or Sauce Labs.
> See `src/content/docs/about/attribution.md`.

## What's here

| Path | What it is |
| --- | --- |
| `src/content/docs/` | Lessons and pages, written in Markdown or MDX |
| `src/content/docs/modules/sauce-demo/` | The Sauce Demo lab (3 lessons) |
| `src/content/docs/roadmap.md` | Full module plan mapped to syllabus learning objectives |
| `src/components/Quiz.astro` | Self-checking quiz; answers stay in the learner's browser |
| `src/components/Checklist.astro` | Tickable checklist that remembers progress locally |
| `examples/` | Runnable Playwright TypeScript tests that match lesson 3 |
| `.github/workflows/deploy.yml` | Builds on every PR, publishes to GitHub Pages on push to `main` |

Built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/), which give you
navigation, dark mode and full-text search with no server.

## Run it locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the built site
```

## Run the example tests

```bash
npx playwright install chromium
npm run test:e2e
```

The tests run against the live Sauce Demo site with one worker. Please keep it that way: it's a shared public
practice site. Override the target or the demo accounts with `SAUCE_DEMO_URL`, `SAUCE_STANDARD_USER`,
`SAUCE_LOCKED_USER` and `SAUCE_PASSWORD` if they change.

## Add a lesson

1. Create a `.md` or `.mdx` file under `src/content/docs/`. Front matter needs at least `title` and `description`.
2. Add it to the `sidebar` in `astro.config.mjs`.
3. Cite the syllabus section and learning objective code (for example `FL-4.2.2`) at the top. Write in your own
   words; don't paste syllabus text.
4. For interactivity in an `.mdx` file:

   ```mdx
   import Quiz from '../../../../components/Quiz.astro';

   <Quiz id="unique-id" questions={[
     { q: 'Question?', options: ['A', 'B'], answer: 1, explain: 'Why B.', lo: 'FL-1.1.1' },
   ]} />
   ```

## Publish on GitHub Pages

1. Make sure the repository is public (Pages on the free GitHub plan needs a public repo).
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow builds the site and publishes it at `https://<owner>.github.io/<repo>/`.

The workflow sets the site URL and base path from the repository name, so renaming the repo needs no code change.

## License

- Code (including `examples/` and code samples in lessons): [MIT](LICENSE)
- Lesson text and quizzes: [CC BY 4.0](LICENSE-CONTENT.md)

The ISTQB® syllabus and the Sauce Demo app are not covered by these licenses; see `LICENSE-CONTENT.md`.
