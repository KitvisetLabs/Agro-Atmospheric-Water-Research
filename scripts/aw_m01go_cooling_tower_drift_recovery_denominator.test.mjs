import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01go_cooling_tower_drift_recovery_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0360544215008063");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_potential_m3_h/d.reported_potential_recovery_fraction,d.conditional_drift_m3_h);near(d.conditional_drift_m3_h-d.reported_potential_m3_h,d.conditional_unrecovered_m3_h);near(d.reported_potential_m3_h/d.plant_rating_mw,d.plant_normalized_m3_mwh);assert.equal(d.actual_fullscale_recovery,null);assert.equal(d.actual_aux_energy,null);assert.equal(d.actual_qualified_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
