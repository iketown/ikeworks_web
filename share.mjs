// Render the homepage's typography and portrait as social and browser artwork.
import { chromium } from 'playwright-core'
const browser = await chromium.launch({channel:'chrome'})
try {
  const page = await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1})
  await page.goto(new URL('./dist/index.html',import.meta.url).href)
  await page.addStyleTag({content:`
    .stage-hero {height:630px}
    .stage-hero nav,.intro p,.intro a {display:none}
    .stage .intro {padding-top:85px}
    .stage h1 {font-size:99px}
    .eyebrow {font-size:15px}
    .stage-hero .intro::after {content:'ike.works';display:block;margin-top:64px;font-size:26px;color:var(--gold)}
  `})
  await page.evaluate(async()=>{await document.fonts.ready;await document.querySelector('.spotlight').decode()})
  await page.screenshot({path:'public/share.jpg',quality:91})
  await page.addStyleTag({content:`
    .stage-hero .frame:not(header),.spotlight,.stage-hero::before {display:none}
    header.frame {margin:0;width:180px;height:180px;justify-content:center}
    .signature {font-size:107px;transform:rotate(-8deg) translate(-4px,-9px)}
  `})
  await page.screenshot({path:'public/icon.png',clip:{x:0,y:0,width:180,height:180}})
} finally {
  await browser.close()
}
