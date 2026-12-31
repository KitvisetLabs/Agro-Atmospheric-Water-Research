import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hw_bo_awd_area_paired_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.giss.nasa.gov/pubs/abs/bo04500c.html");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.paired_observations/d.studies,d.conditional_pairs_per_study);near(d.modeled_area_fraction*d.synthetic_area_ha,d.conditional_area_ha);near(1-d.modeled_area_fraction,d.not_established_fraction);assert.ok(d.conditional_area_ha!==d.paired_observations*.37);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
