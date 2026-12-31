import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fh_igawa_mist_ion_estimation_not_bulk_assay.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosenv.2017.10.029");});
test('source arithmetic and negative controls',()=>{near(d.estimated_ion_eq_L*1000,d.conditional_ion_meq_L);near(d.synthetic_mist_L*d.estimated_ion_eq_L,d.synthetic_ion_eq);near(d.synthetic_ion_eq/d.synthetic_final_L,d.synthetic_final_eq_L);assert.equal(d.actual_collector_assay,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
