import { chromium } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
const out = 'evidence/v3/baseline'
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ headless: true, executablePath: path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium-1255/chrome-win64/chrome.exe') })
const report = []
try {
  for (const width of [1440, 768, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, recordVideo: { dir: out, size: { width, height: 900 } } })
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:3001', { waitUntil: 'networkidle' })
    await page.waitForTimeout(2000)
    await page.screenshot({ path: `${out}/${width}-hero.jpg` })
    for (const id of ['mirada', 'proyectos', 'servicios', 'recorrido', 'estudio', 'preguntas', 'contacto']) {
      await page.locator('#' + id).scrollIntoViewIfNeeded()
      await page.waitForTimeout(500)
      await page.screenshot({ path: `${out}/${width}-${id}.jpg` })
    }
    const steps = await page.locator('[data-journey-step]').evaluateAll(els => els.map(el => el.getBoundingClientRect().top + scrollY - innerHeight / 2))
    for (const p of [0, .25, .5, .75, 1, .5, 0]) {
      await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), steps[0] + (steps.at(-1) - steps[0]) * p)
      await page.waitForTimeout(650)
      await page.screenshot({ path: `${out}/${width}-journey-${p * 100}.jpg` })
    }
    for (const slug of ['casa-entre-sierras', 'patio-de-luz', 'casa-del-horizonte']) {
      await page.goto('http://127.0.0.1:3001/proyectos/' + slug, { waitUntil: 'networkidle' })
      const h = await page.evaluate(() => document.documentElement.scrollHeight)
      for (let y = 0; y < h; y += 700) {
        await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y)
        await page.waitForTimeout(100)
      }
      await page.screenshot({ path: `${out}/${width}-${slug}.jpg`, fullPage: true })
    }
    report.push({ width, captured: true })
    const video = page.video()
    await context.close()
    await video.saveAs(`${out}/${width}-review.webm`)
  }
  await writeFile(out + '/review.json', JSON.stringify(report, null, 2))
} finally { await browser.close() }
