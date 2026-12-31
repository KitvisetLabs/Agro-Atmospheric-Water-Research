import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04es_siam_condensate_table_text_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04ES");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/w11081696");});
test('source arithmetic and negative controls',()=>{assert.equal(d.city_samples.reduce((a,b)=>a+b,0),d.sample_count);d.s6.forEach((v,i)=>near(v/d.historical_irrigation[i],d.ratios[i]));assert.equal(d.mn_values.filter(v=>v>d.mn_threshold).length,d.mn_count);near(d.mn_count/d.metal_subset,d.mn_rate);assert.equal(d.qualified_lot,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
