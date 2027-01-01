import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jt_jacob_ion_balance_not_analyte_validation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://reference-global.com/article/10.3402/tellusb.v36i4.14909");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(Math.floor(d.indexed_fog_samples*d.indexed_ion_balance_fraction_over)+1,d.conditional_min_integer_cases);near(d.synthetic_true_nitrate_units+d.synthetic_other_coeluting_units,d.synthetic_signal_units);near((d.synthetic_signal_units-d.synthetic_true_nitrate_units)/d.synthetic_true_nitrate_units,d.synthetic_overestimation_fraction);assert.equal(d.actual_nitrate_correction,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
