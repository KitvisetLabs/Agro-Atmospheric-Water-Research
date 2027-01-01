import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04je_khoury_lebanon_organic_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/39705951/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.phenols_acids_approx_pct/d.hydrophobic_upper_exclusive_pct,15.4);assert.ok(d.hydrophobic_upper_exclusive_pct<d.phenols_acids_approx_pct)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
