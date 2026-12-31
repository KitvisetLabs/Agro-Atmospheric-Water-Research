import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fj_william_cloth_evaporated_not_collected.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.energy.2015.06.125");});
test('source arithmetic and negative controls',()=>{near(d.evaporated_L_m2_day[0]/d.evaporated_L_m2_day[1]-1,d.relative_evap_gain);near(d.efficiency_pct[0]-d.efficiency_pct[1],d.efficiency_pp);near(d.cloth_natural_g_m2_day.reduce((a,b)=>a+b,0)/4,d.unweighted_natural_mean);assert.equal(d.actual_collected_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
