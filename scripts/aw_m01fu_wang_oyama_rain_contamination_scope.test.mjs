import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fu_wang_oyama_rain_contamination_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s11270-021-05205-0");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_mixed_L*d.reported_average_rain_fraction,d.synthetic_rain_L);near(d.synthetic_mixed_L-d.synthetic_rain_L,d.synthetic_nonrain_L);near(d.synthetic_mixed_L/d.synthetic_nonrain_L,d.synthetic_gross_over_nonrain);assert.equal(d.actual_fog_only_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
