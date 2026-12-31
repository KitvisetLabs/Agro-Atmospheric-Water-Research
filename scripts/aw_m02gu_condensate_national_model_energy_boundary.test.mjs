import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gu_condensate_national_model_energy_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.wri.2026.100383");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.regional_million_m3.reduce((a,b)=>a+b),d.total_million_m3);near(d.total_million_m3*(d.desal_energy_kwh_m3[0]-d.recovery_energy_kwh_m3[1])/1000,d.conditional_unpaired_net_twh[0]);near(d.total_million_m3*(d.desal_energy_kwh_m3[1]-d.recovery_energy_kwh_m3[0])/1000,d.conditional_unpaired_net_twh[1]);for(let i=0;i<2;i++)near(d.source_reported_net_twh[i]*1e9/(d.total_million_m3*1e6),d.conditional_reported_net_kwh_m3[i]);assert.notEqual(d.source_reported_net_twh[0],d.conditional_unpaired_net_twh[0]);assert.equal(d.actual_net_twh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
