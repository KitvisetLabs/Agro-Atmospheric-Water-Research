import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jv_catunda_dataset_trial_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://data.mendeley.com/datasets/npwbtntgtj/1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.trials*d.measurement_hours_each,462);assert.equal(d.trials*(d.measurement_hours_each+1),504);assert.equal(d.records_downloaded,false);assert.equal(d.observed_total_l,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
