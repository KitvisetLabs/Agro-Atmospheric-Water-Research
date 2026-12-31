import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ez_casallas_barley_fodder_sec_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M02EZ source identity',()=>{assert.equal(d.id,'AW-M02EZ');assert.equal(d.source,'https://doi.org/10.1016/j.compag.2024.108666');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M02EZ arithmetic and adverse',()=>{d.reported_paired_power_W.forEach((v,i)=>{near(v/d.reported_paired_mL_h[i],d.conditional_kWh_raw_L[i]);near(v*168/1000,d.conditional_168h_electric_kWh[i]);near(d.conditional_kWh_raw_L[i]*d.illustrative_tariff_THB_kWh,d.conditional_electricity_only_THB_raw_L[i])});assert.equal(d.actual_wall_energy,null);assert.equal(d.actual_lcow,null);});
test('AW-M02EZ evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
