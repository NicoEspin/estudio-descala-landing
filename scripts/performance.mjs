import { chromium } from '@playwright/test'
import lighthouse from 'lighthouse'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const label = process.argv[2] || 'v2'
const url = process.argv[3] || 'http://127.0.0.1:3001/'
const out = path.resolve(process.env.PERFORMANCE_OUT || 'docs/evidence/v2/performance', label)
await mkdir(out, { recursive: true })
const executablePath = process.env.CHROME_PATH || path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium-1255/chrome-win64/chrome.exe')
const browser = await chromium.launch({ executablePath, headless: true, args: ['--remote-debugging-port=9222'] })
try {
  const runs = []
  for (let i = 1; i <= 3; i++) {
    const result = await lighthouse(url, { port: 9222, output: ['json', 'html'], logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'seo'], formFactor: 'mobile', screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 1.75, disabled: false } })
    await writeFile(path.join(out, `run-${i}.json`), result.report[0])
    if (i === 1) await writeFile(path.join(out, 'report.html'), result.report[1])
    const { lhr } = result
    const run = { run: i, performance: lhr.categories.performance.score * 100, accessibility: lhr.categories.accessibility.score * 100, seo: lhr.categories.seo.score * 100, lcp: lhr.audits['largest-contentful-paint'].numericValue, cls: lhr.audits['cumulative-layout-shift'].numericValue, tbt: lhr.audits['total-blocking-time'].numericValue, fcp: lhr.audits['first-contentful-paint'].numericValue, bytes: lhr.audits['total-byte-weight'].numericValue, environment: lhr.environment, throttling: lhr.configSettings.throttling }
    runs.push(run)
    console.log(JSON.stringify(run))
  }
  await writeFile(path.join(out, 'summary.json'), JSON.stringify({ url, date: new Date().toISOString(), runs }, null, 2))
} finally { await browser.close() }
