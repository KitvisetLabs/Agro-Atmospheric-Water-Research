import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fe_ikeura_repeated_recovery_account_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M03FE source identity',()=>{assert.equal(d.id,'AW-M03FE');assert.equal(d.source,'https://doi.org/10.1007/s10333-026-01087-2');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M03FE arithmetic and adverse',()=>{d.reported_ratio_cold_warm_approx.forEach((v,i)=>{near(d.synthetic_initial_external_L*(v+v*v+v*v*v),d.synthetic_gross_capture_over_3_passes[i]);near(d.synthetic_initial_external_L*v**d.synthetic_repeat_passes,d.synthetic_remaining_inventory_after_3[i]);near(d.synthetic_initial_external_L-d.synthetic_remaining_inventory_after_3[i],d.synthetic_unrecovered_over_3[i]);near(d.synthetic_unrecovered_over_3[i]+d.synthetic_remaining_inventory_after_3[i],d.synthetic_initial_external_L);near(100*(1-v),d.synthetic_external_makeup_ideal_steady_L_per_100_ET[i]);assert.ok(d.synthetic_gross_capture_over_3_passes[i]>d.synthetic_remaining_inventory_after_3[i])});assert.equal(d.actual_reentry_or_makeup_reduction_L,null);assert.equal(d.actual_new_air_water_L,null);});
test('AW-M03FE evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
