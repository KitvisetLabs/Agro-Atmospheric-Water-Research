import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ka_millet_fog_sulfate_equivalent_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04KA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/15093495/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sulfate_max_ueq_l/d.sulfate_charge_abs,d.sulfate_max_umol_l);near(d.sulfate_max_umol_l*d.sulfate_molar_mass_g_mol/1000,d.sulfate_max_mg_l);assert.equal(d.paired_species_maxima,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
