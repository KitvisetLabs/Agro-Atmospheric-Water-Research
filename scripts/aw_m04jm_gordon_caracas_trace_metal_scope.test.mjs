import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jm_gordon_caracas_trace_metal_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/1352-2310(94)90108-2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_max_pb_mg_l*1000,d.conditional_ug_l[0]);near(d.source_max_zn_mg_l*1000,d.conditional_ug_l[1]);assert.ok(d.min_ph<d.mean_ph_range[0]);assert.equal(d.paired_metal_sample_identity,null);assert.equal(d.actual_tank_treatment_removal,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
