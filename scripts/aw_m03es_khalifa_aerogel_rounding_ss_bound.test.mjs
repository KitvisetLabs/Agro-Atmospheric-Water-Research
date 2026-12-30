import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03es_khalifa_aerogel_rounding_ss_bound.json',import.meta.url),'utf8'));
test('AW-M03ES source identity',()=>{assert.equal(d.id,'AW-M03ES');assert.equal(d.source,'https://doi.org/10.3390/polym18232948');});
test('AW-M03ES arithmetic and adverse',()=>{let max=0;for(let k=0;k<64;k++){const a=d.means_scaled.map((x,j)=>x+((k>>j)&1?1:-1)*d.halfsteps_scaled[j]);const n=6*a.reduce((s,x)=>s+x*x,0)-a.reduce((s,x)=>s+x,0)**2;max=Math.max(max,n);}assert.equal(max,d.maximum_numerator);assert.equal(max/d.denominator,d.conditional_max_between_ss);assert.ok(d.conditional_max_between_ss<d.printed_between_ss);assert.equal(d.actual_replicates,null);});
test('AW-M03ES evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
