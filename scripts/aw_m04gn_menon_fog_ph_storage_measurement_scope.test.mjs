import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gn_menon_fog_ph_storage_measurement_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://journals.ametsoc.org/view/journals/apme/39/6/1520-0450_2000_039_0887_chacds_2.0.co_2.xml");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(-(d.synthetic_storage_ph-d.synthetic_field_ph)),d.synthetic_activity_ratio);near(10**(-d.source_field_ph_sd_approx),d.conditional_sd_activity_ratio[0]);near(10**d.source_field_ph_sd_approx,d.conditional_sd_activity_ratio[1]);assert.equal(d.actual_storage_shift,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
