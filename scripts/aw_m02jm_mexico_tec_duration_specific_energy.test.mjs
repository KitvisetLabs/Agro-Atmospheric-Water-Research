import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jm_mexico_tec_duration_specific_energy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://riaa.uaem.mx/xmlui/handle/20.500.12055/5355?show=full");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.long_ml[0]/d.long_hours,d.long_mean_ml_h[0]);near(d.long_ml[1]/d.long_hours,d.long_mean_ml_h[1]);near(d.energy_kwh/(d.long_ml[1]/1000),d.reported_sec_kwh_l);near(d.energy_kwh/(d.long_ml[0]/1000),d.conditional_sec_kwh_l[1]);near(d.conditional_sec_kwh_l[1]*d.electricity_scenario_usd_kwh,d.conditional_electricity_usd_l[1]);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
