import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03iz_liu_hybrid_sorption_release.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://onlinelibrary.wiley.com/doi/10.1002/smll.202509128?af=R");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.uptake_30rh_g_g*d.desorption_fraction,d.conditional_released_g_g);assert.ok(d.uptake_hours_38rh*60>d.desorption_minutes);assert.equal(d.actual_water_cost,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
