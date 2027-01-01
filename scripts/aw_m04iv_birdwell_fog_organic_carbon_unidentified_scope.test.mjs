import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04iv_birdwell_fog_organic_carbon_unidentified_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosenv.2010.05.055");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.conditional_unidentified_lower_exclusive_mg_l,d.stipulated_sample_toc_mg_l*d.unidentified_organic_carbon_fraction_typical_lower_exclusive);assert.ok(d.toc_range_mg_l[0]<d.typical_sample_toc_range_mg_l[0]);assert.ok(d.toc_range_mg_l[1]>d.typical_sample_toc_range_mg_l[1]);assert.equal(d.actual_identified_species_mass_mg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
