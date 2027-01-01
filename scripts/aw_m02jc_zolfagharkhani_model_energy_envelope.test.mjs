import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jc_zolfagharkhani_model_energy_envelope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.enconman.2018.05.016");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.model_yield_l_d[0]*d.model_sec_wh_l[0]/1000,d.conditional_unpaired_kwh_d[0]);near(d.model_yield_l_d[1]*d.model_sec_wh_l[1]/1000,d.conditional_unpaired_kwh_d[1]);assert.equal(d.measured_wall_kwh,null);assert.equal(d.accepted_lcow,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
