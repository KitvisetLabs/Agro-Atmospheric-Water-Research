import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fs_rice_pump_carbon_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/su18105097");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.pump_irrigation_tCO2e_t/d.gravity_irrigation_tCO2e_t,.289/.06);near(d.pump_wet2021_total/d.gravity_wet2021_total,1.333/1.129);near(d.pump_factor_kgCO2e_m3*1000,51);assert.notEqual(d.pump_irrigation_tCO2e_t/d.gravity_irrigation_tCO2e_t,d.pump_wet2021_total/d.gravity_wet2021_total);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
