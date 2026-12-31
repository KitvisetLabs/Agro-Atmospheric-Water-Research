import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fx_fog_quality_site_sample_weighting.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0169809509003287");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.samples.reduce((s,x)=>s+x,0),d.sample_total);d.samples.forEach((x,i)=>near(x/d.sample_total,d.site_sample_weights[i]));near(d.samples.reduce((s,x,i)=>s+x*d.synthetic_fail_rates[i],0)/d.sample_total,d.synthetic_pooled_fail);near(d.synthetic_fail_rates.reduce((s,x)=>s+x,0)/3,d.synthetic_equal_site_fail);assert.ok(d.synthetic_pooled_fail<d.synthetic_equal_site_fail);assert.equal(d.actual_fail_rates,null);assert.equal(d.cleared_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
