import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hp_thomas_bodles_harvest_irrigation_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ageconsearch.umn.edu/record/264655/files/wiae-1975-46.pdf#page=13");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.reported_irr_in_per_fortnight*25.4,d.conditional_depth_mm);near(d.conditional_depth_mm*10,d.conditional_m3_ha_fortnight);for(let i=0;i<3;i++){near(d.digestible_cp_lb_ac[i]/d.crude_protein_lb_ac[i],d.derived_digestible_fraction[i]);assert.equal(Math.round(d.derived_digestible_fraction[i]*100),d.printed_digestible_pct[i]);}assert.equal(d.crude_protein_lb_ac[0]-d.narrative_cp_upper_lb_ac,80);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
