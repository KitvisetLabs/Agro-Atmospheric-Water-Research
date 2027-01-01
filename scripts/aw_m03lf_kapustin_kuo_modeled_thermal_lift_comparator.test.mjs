import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lf_kapustin_kuo_modeled_thermal_lift_comparator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/WO2023028020A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.model_desorption_c[i]-d.model_condensation_c[i],d.conditional_temperature_lift_k[i]);assert.ok(d.conditional_temperature_lift_k[0]>d.conditional_temperature_lift_k[2]);assert.equal(d.measured_cop,null);assert.equal(d.measured_kwh_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
