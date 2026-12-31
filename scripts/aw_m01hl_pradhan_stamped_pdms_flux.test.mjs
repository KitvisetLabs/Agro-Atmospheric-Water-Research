import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hl_pradhan_stamped_pdms_flux.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.desal.2025.119535");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.flux_kg_m2_h*1000/10000,2.4);near(d.flux_kg_m2_h*d.synthetic_area_m2*d.synthetic_hours,.24);assert.equal(d.qualified_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
