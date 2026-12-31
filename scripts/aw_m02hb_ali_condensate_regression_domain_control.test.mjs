import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hb_ali_condensate_regression_domain_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.researchgate.net/publication/328365864_Quantification_of_Condensate_Water_Generated_from_Air_Conditioning_System");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_train_sets+d.source_held_sets,14);d.synthetic_elapsed_min.forEach((v,i)=>{near(d.source_coeff[0]*d.synthetic_t_c+d.source_coeff[1]*d.synthetic_h_pp+d.source_coeff[2]*v,d.synthetic_raw_ml_per_ton[i]);near(Math.max(0,d.synthetic_raw_ml_per_ton[i]),d.synthetic_nonnegative_guard_ml_per_ton[i])});assert.equal(d.actual_prediction,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
