// Prints the Lighthouse CI results (the median run of each URL) as a Markdown table:
// category scores, Core Web Vitals and JavaScript transferred. Run after `npm run lhci`.
// In GitHub Actions it also goes to the job summary.
import { appendFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = '.lighthouseci/reports';
const manifest = JSON.parse(readFileSync(join(DIR, 'manifest.json'), 'utf8'));

const rows = manifest
  .filter((entry) => entry.isRepresentativeRun)
  .map((entry) => {
    const lhr = JSON.parse(readFileSync(entry.jsonPath, 'utf8'));
    const audit = (id) => lhr.audits[id]?.numericValue ?? NaN;
    const score = (id) => Math.round(lhr.categories[id].score * 100);
    const script = lhr.audits['resource-summary'].details.items.find((i) => i.resourceType === 'script');
    return [
      new URL(entry.url).pathname,
      score('performance'),
      score('accessibility'),
      score('best-practices'),
      score('seo'),
      `${(audit('largest-contentful-paint') / 1000).toFixed(2)} s`,
      audit('cumulative-layout-shift').toFixed(3),
      `${Math.round(audit('total-blocking-time'))} ms`,
      `${(audit('first-contentful-paint') / 1000).toFixed(2)} s`,
      `${((script?.transferSize ?? 0) / 1024).toFixed(1)} kB`,
    ];
  });

const header = ['Page', 'Perf', 'A11y', 'Best pr.', 'SEO', 'LCP', 'CLS', 'TBT', 'FCP', 'JS (gzip)'];
const table = [header, header.map(() => '---'), ...rows].map((r) => `| ${r.join(' | ')} |`).join('\n');
const markdown = `### Lighthouse (mobile, median of ${manifest.length / rows.length} runs)\n\n${table}\n`;

console.log(markdown);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown);
