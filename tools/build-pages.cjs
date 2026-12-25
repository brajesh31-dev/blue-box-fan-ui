'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),destination=path.resolve(process.argv[2]||'_site'),catalog=require('../catalog.json');
assert.notEqual(destination,root);
if(fs.existsSync(destination)){assert.ok(fs.statSync(destination).isDirectory());assert.equal(fs.readdirSync(destination).length,0,'Build destination must be empty');}
else fs.mkdirSync(destination,{recursive:true});
function copy(relative){const f=path.join(root,relative),target=path.join(destination,relative);fs.mkdirSync(path.dirname(target),{recursive:true});fs.cpSync(f,target,{recursive:true});}
for(const f of ['index.html','gallery.css','gallery.js','art','catalog.json'])copy(f);
for(const c of catalog.components)for(const item of [c.entry,c.style,c.script,c.art,'examples/index.html','examples/demo.css','examples/demo.js',c.exampleScenario])copy(path.join(c.slug,item));
// Generate the live project sitemap from the same authoritative component catalog.
const site='https://brajesh31-dev.github.io/blue-box-fan-ui/';
const urls=[site,...catalog.components.map(c=>{
  assert.match(c.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/,'Unexpected component sitemap slug');
  return site+c.slug+'/';
})];
assert.equal(new Set(urls).size,urls.length,'Duplicate sitemap entry');
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n';
fs.writeFileSync(path.join(destination,'sitemap.xml'),sitemap);
function walk(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)]);}
const files=walk(destination);assert.equal(files.filter(f=>f.endsWith('.html')).length,1+catalog.components.length*2);assert.equal(files.filter(f=>f.endsWith('.webp')).length,catalog.components.length+1);
console.log('Pages artifact',files.length,'runtime and example files.');
