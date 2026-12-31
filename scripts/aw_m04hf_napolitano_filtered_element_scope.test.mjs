import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hf_napolitano_filtered_element_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosenv.2026.122327");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.quantified_elements/d.targeted_elements,.90476190476);assert.equal(100-d.major_mass_pct[1],2);assert.equal(100-d.major_mass_pct[0],6);near(d.rho_air-d.rho_liquid,.68);assert.ok(d.p_liquid>.05&&d.p_air>.05);assert.equal(d.qualified_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
