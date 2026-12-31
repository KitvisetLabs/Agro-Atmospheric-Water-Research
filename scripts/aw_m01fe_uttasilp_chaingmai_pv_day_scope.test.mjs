import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fe_uttasilp_chaingmai_pv_day_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.7567/JJAP.57.08RH05");});
test('source-scope arithmetic and controls',()=>{near(d.reported_PV_nameplate_W/d.reported_preliminary_L_day_approx,d.conditional_nameplate_W_per_reported_L_day);for(let i=0;i<2;i++)near(d.reported_PV_nameplate_W*d.synthetic_full_power_h[i]/1000,d.synthetic_PV_energy_kWh[i]);assert.equal(d.actual_battery_voltage,null);assert.equal(d.actual_day_energy_kWh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
