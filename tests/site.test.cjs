const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
for(const file of ['index.html','estudio.html','visualizacion.html','simulacion.html','flyer.html','historial.html']){
 const html=fs.readFileSync(path.join(root,file),'utf8'),ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size,'IDs duplicados en '+file);
 for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){const url=match[1];if(/^(?:https?:|data:|#)/.test(url))continue;const target=url.split(/[?#]/)[0];assert(fs.existsSync(path.join(root,target)),file+' requiere '+target);}
 assert(html.includes('V5.2'),'Versión inconsistente en '+file);
}
const page=fs.readFileSync(path.join(root,'estudio.html'),'utf8');
for(const key of Object.keys(require('../study-engine.js').defaults))if(key!=='loads')assert(page.includes('id="'+key+'"'),'Falta entrada '+key);
assert(!page.includes('C:/'));assert(!page.includes('file://'));
for(const src of ['study-catalog.js','study-engine.js','study-app.js','study-math.js'])assert(page.includes(src+'?v=5.0.0'));
console.log('Sitio OK: enlaces locales, recursos incluidos, formularios completos, versiones e IDs únicos.');

assert(page.includes('study-report.js?v=5.1.0'));assert(page.includes('study-report-equations.js?v=5.0.1'));
for(const name of ['index.html','estudio.html','visualizacion.html','simulacion.html','flyer.html','historial.html']){const html=fs.readFileSync(path.join(root,name),'utf8');for(const file of ['theme.css','site-ui.js'])assert(html.includes(file+'?v=5.2.0'));}
