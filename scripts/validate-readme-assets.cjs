const assert=require('node:assert/strict');
const {readFileSync,statSync}=require('node:fs');

const svgPath='assets/github-contribution-grid-snake-dark.svg';
const svg=readFileSync(svgPath,'utf8');
assert.ok(statSync(svgPath).size > 300 && statSync(svgPath).size < 2000000);
assert.match(svg,/^<svg\b/);
assert.match(svg,/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
assert.doesNotMatch(svg,/<script\b|<!DOCTYPE|onload\s*=|onerror\s*=/i);
for(const [file,label] of [
 ['quality.json','QUALITY FLOOR'],
 ['surface.json','RUNTIME SURFACE'],
 ['site-latency.json','EDGE TTFB']
]){
 const p='assets/readme-telemetry/'+file;
 const raw=readFileSync(p,'utf8');
 assert.ok(raw.length>40 && raw.length<5000,p+': invalid size');
 const doc=JSON.parse(raw);
 assert.equal(doc.schemaVersion,1);
 assert.equal(doc.label,label);
 assert.match(doc.color,/^[0-9A-Fa-f]{6}$/);
 assert.ok(typeof doc.message==='string' && doc.message.length>0 && doc.message.length<80);
}
console.log('PASS: four kinetic README assets validated');
