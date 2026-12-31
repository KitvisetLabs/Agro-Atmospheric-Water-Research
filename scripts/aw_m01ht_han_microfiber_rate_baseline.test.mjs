import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ht_han_microfiber_rate_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/smll.202509852");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.collection_g_min*60,2.76);near(d.collection_g_min/d.reported_prior_ratio,.0285714285714);near((d.reported_prior_ratio-1)*100,61);assert.equal(d.actual_area_m2,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
