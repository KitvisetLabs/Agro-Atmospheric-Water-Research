import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kk_khunthasuvon_rice_irrigation_nutrient_interaction.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0378-4290(98)00109-9");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.experiments*2,d.paired_fields_nominal);near(1-d.reported_max_reduction_pct/100,d.conditional_retained_fraction);near(d.mean_manure_gain_kg_ha*.16,d.manure_gain_kg_rai);near(d.mean_chemical_gain_kg_ha*.16,d.chemical_gain_kg_rai);assert.equal(d.actual_irrigation_l,null);assert.equal(d.actual_awg_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
