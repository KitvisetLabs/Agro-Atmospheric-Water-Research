import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ky_velasco_2012_serial_recovery.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/WO2012172525A2/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_released_kg/d.synthetic_adsorbed_kg,d.synthetic_stage_fractions[0]);near(d.synthetic_condensed_kg/d.synthetic_released_kg,d.synthetic_stage_fractions[1]);near(d.synthetic_recovered_kg/d.synthetic_condensed_kg,d.synthetic_stage_fractions[2]);near(d.synthetic_stage_fractions.reduce((a,b)=>a*b,1),d.synthetic_recovery_fraction);near(d.synthetic_released_kg-d.synthetic_recovered_kg,3);assert.equal(d.actual_sorbent_recovery,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
