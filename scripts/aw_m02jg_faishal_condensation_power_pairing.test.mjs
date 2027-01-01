import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jg_faishal_condensation_power_pairing.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.mercubuana.ac.id/52206/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.max_condensation_l_min*60,d.conditional_l_h);near(d.power_extremes_w[0]/1000/d.conditional_l_h,d.conditional_unpaired_sec_kwh_l[0]);near(d.power_extremes_w[1]/1000/d.conditional_l_h,d.conditional_unpaired_sec_kwh_l[1]);near(d.cop_radiator/d.cop_plain_water,d.conditional_cop_ratio);assert.equal(d.actual_paired_energy,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
