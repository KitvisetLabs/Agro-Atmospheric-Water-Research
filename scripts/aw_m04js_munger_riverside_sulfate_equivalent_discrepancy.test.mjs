import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04js_munger_riverside_sulfate_equivalent_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://thesis.library.caltech.edu/629/9/munger-jw_1989.pdf#page=137");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.indexed_thesis_sulfate_microN/d.sulfate_charge_magnitude/1000,d.conditional_thesis_mmol_l);near(d.indexed_journal_sulfate_microM/1000,d.conditional_journal_mmol_l);near(d.conditional_thesis_mmol_l*d.sulfate_molar_mass_g_mol,d.conditional_thesis_mg_l);near(d.conditional_journal_mmol_l*d.sulfate_molar_mass_g_mol,d.conditional_journal_mg_l);near(d.conditional_journal_mg_l/d.conditional_thesis_mg_l,2);assert.equal(d.visual_verified,false);assert.equal(d.actual_sulfate_concentration_mg_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
