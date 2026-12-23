const fs=require('node:fs'),assert=require('node:assert/strict')
const pages=fs.readdirSync('.').filter(f=>f.endsWith('.html'))
assert.equal(pages.length,7)
for(const page of pages){
 const html=fs.readFileSync(page,'utf8')
 assert(html.includes('<h1>'),page)
 for(const target of pages)assert(html.includes('href="'+target+'"'),page+' missing '+target)
 for(const [,path] of html.matchAll(/(?:src|href)="([^"#]+)"/g))assert(fs.existsSync(path),path)
 console.log(page,'OK')
}
for(const file of ['site.js','app.js','profile.js','photos.js','build.cjs'])new Function(fs.readFileSync(file,'utf8'))
assert(fs.existsSync('gallery.png'))
console.log('Script syntax and internal links passed')
