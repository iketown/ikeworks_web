import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { rmSync, cpSync, mkdirSync, writeFileSync } from 'node:fs'

const bundle = await build({
  entryPoints: ['src/pages.jsx'], write: false, bundle: true, platform: 'node',
  format: 'esm', packages: 'external', jsx: 'automatic'
})
const modulePath = './node_modules/.ike-pages.mjs'
writeFileSync(modulePath, bundle.outputFiles[0].contents)
const { render } = await import(modulePath)

rmSync('dist', {recursive:true, force:true})
cpSync('public', 'dist', {recursive:true})
mkdirSync('dist/fonts', {recursive:true})
for (const name of ['newsreader', 'dm-sans', 'yellowtail']) {
  const variable = name !== 'yellowtail'
  const folder = 'node_modules/@fontsource' + (variable ? '-variable/' : '/') + name
  const file = name + '-latin-' + (variable ? 'standard' : '400') + '-normal.woff2'
  cpSync(folder + '/files/' + file, 'dist/fonts/' + name + '.woff2')
  cpSync(folder + '/LICENSE', 'dist/fonts/' + name + '-LICENSE.txt')
}

execFileSync('node_modules/.bin/tailwindcss', ['-i', 'src/main.css', '-o', 'dist/site.css', '--minify'], {stdio:'inherit'})
writeFileSync('dist/index.html', render())
