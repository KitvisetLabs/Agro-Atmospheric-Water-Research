import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fp_munoz_garcia_tree_duty_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.compag.2013.01.014");});
test('source arithmetic and negative controls',()=>{d.example_1h_ml.forEach((v,i)=>near(d.example_energy_Wh/v,d.conditional_sec_kWh_L[i]));near(d.hypothetical_pv_Wh_day/d.predicted_ml_day,d.conditional_pv_kWh_L);near(d.battery_V*d.battery_Ah,d.nominal_battery_Wh);assert.equal(d.actual_tree_delivery_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
