import { cpSync, rmSync, writeFileSync } from 'node:fs'

// Build Output API v3 lets this static site deploy independently of the
// legacy Next.js project's Node version, build command, and Git integration.
const output = '.vercel/output'
rmSync(output, {recursive:true, force:true})
cpSync('dist', output + '/static', {recursive:true})
const archive = 'https://ikeworks-web-g6yihdju5-ike76.vercel.app'
const config = {
  version:3,
  routes:[
    {src:'^/((?:dev|design|music|redux)(?:/.*)?)$', status:307, headers:{Location:archive+'/$1'}},
    {src:'^/favicon[.]ico$', dest:'/icon.png'},
    {src:'^/$', dest:'/index.html'},
    {handle:'filesystem'},
    {src:'^/.*$',status:404,dest:'/404.html'}
  ]
}
writeFileSync(output + '/config.json', JSON.stringify(config, null, 2))
