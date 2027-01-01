import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kd_wegissa_desiccant_model_mismatch_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://etd.aau.edu.et/items/f148b5fd-d9bd-4fc9-8d36-8876e7f76c91");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.experimental_days,1);assert.equal(d.observed_surface_condensation,true);assert.equal(d.numerical_experiment_agreement,false);assert.equal(d.model_predicted_l,null);assert.equal(d.observed_collected_l,null);assert.equal(d.model_error_l,null);assert.equal(d.potential_low_yield_causes.length,3);assert.equal(d.causes_confirmed,false);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
