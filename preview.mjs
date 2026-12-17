import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'

const local = !process.env.CHECK_URL
const url = process.env.CHECK_URL || new URL('./dist/index.html', import.meta.url).href
if (local) mkdirSync('mockups', {recursive:true})
const browser = await chromium.launch({channel:'chrome', headless:true})
try {
  const page = await browser.newPage({reducedMotion:'reduce'})
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()) })
  await page.goto(url)
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map(img => { img.loading='eager'; return img.decode() }))
    for (const src of ['icon.png','share.jpg']) {
      const image = new Image()
      image.src = src
      await image.decode()
    }
  })
  assert.equal(await page.locator('h1').innerText(), 'Brian ‘IKE’\nEichenberger')
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://ike.works/')
  assert.equal(await page.locator('nav a[aria-label="Instagram"]').getAttribute('href'),'https://www.instagram.com/brianeichenberger')
  assert.equal(await page.locator('.text-link').getAttribute('href'),'https://www.theswellsounds.com/')
  for (const width of [320,375,390,430,600,767,768,900,1024,1280,1440,1920,2560]) {
    await page.setViewportSize({width, height:width<768?844:900})
    const metrics = await page.evaluate(async () => {
      await document.fonts.ready
      await document.querySelector('.spotlight').decode()
      const title = document.querySelector('h1')
      return {
        lines:Math.round(title.offsetHeight / parseFloat(getComputedStyle(title).lineHeight)),
        size:document.body.scrollWidth,
        missing:[...document.querySelectorAll('a[href^="#"]')].filter(a => !document.querySelector(a.hash)).length,
        broken:[...document.fonts].filter(f=>f.status==='error').length
      }
    })
    assert.equal(metrics.size,width,'overflow at '+width)
    assert.equal(metrics.lines,2,'name wraps at '+width)
    assert.equal(metrics.missing+metrics.broken,0)
    if (local && [390,1440].includes(width)) {
      const file = 'mockups/stage'+(width===390?'-mobile':'')
      const height = await page.evaluate(() => document.documentElement.scrollHeight)
      await page.setViewportSize({width,height})
      await page.screenshot({path:file+'.jpg',quality:94})
      if(width===1440) await page.screenshot({path:file+'-intro.jpg',quality:94,clip:{x:0,y:0,width,height:900}})
    }
  }
  for (const width of [390,1440]) {
    await page.setViewportSize({width,height:844})
    for (const [selector,id] of [['.button','swell'], ['nav a[href="#story"]','story'], ['footer a[href="#top"]','top'], ['nav a[href="#swell"]','swell'], ['.brand','top']]) {
      await page.locator(selector).click()
      await page.waitForURL('**#'+id)
      const bounds = await page.locator('#'+id).boundingBox()
      assert.ok(bounds.y>=-1 && bounds.y<100, 'target out of view: '+id)
    }
  }
  assert.deepEqual(errors,[])
  console.log('Layout, images, metadata, fonts, and navigation passed for '+url)
} finally {
  await browser.close()
}
