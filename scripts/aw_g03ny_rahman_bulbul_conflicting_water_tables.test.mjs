import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ny_rahman_bulbul_conflicting_water_tables.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.11648/j.aff.20140302.16");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.t4_avg_cm[0]-d.t4_avg_cm[1],d.table4_difference_cm);near(d.t5_avg_cm[0]-d.t5_avg_cm[1],d.table5_difference_cm);near(d.table4_difference_cm*16000,d.conditional_rai_l[0]);near(d.table5_difference_cm*16000,d.conditional_rai_l[1]);d.grain_kg_ha.forEach((v,i)=>assert.ok(Math.abs(v/d.t5_avg_cm[i]-d.printed_wue[i])>30));assert.equal(d.actual_matched_wue,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
