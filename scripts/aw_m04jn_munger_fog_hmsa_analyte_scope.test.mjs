import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jn_munger_fog_hmsa_analyte_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/17769644/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_hmsa_max_umol_l*d.conditional_sulfur_molar_mass_g_mol/1000,d.conditional_hmsa_equiv_mg_s_l);assert.ok(d.source_hmsa_max_umol_l>d.source_total_formaldehyde_umol_l[1]);assert.equal(d.paired_analyte_identity,null);assert.equal(d.actual_tank_hmsa_mg_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
