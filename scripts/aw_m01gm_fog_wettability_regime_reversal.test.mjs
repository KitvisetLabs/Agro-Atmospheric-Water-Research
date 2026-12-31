import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gm_fog_wettability_regime_reversal.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.frontiersin.org/journals/physics/articles/10.3389/fphy.2021.680641/full");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.mesh20_advance_deg-d.mesh20_recede_deg,d.hysteresis_deg[0]);near(d.mesh40_advance_deg-d.mesh40_recede_deg,d.hysteresis_deg[1]);near(d.theoretical_aero_percent[0]-d.theoretical_aero_percent[1],d.aero_difference_pp);near(d.industrial_observation_minutes/d.atmospheric_observation_minutes,10);assert.equal(d.actual_qualified_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
