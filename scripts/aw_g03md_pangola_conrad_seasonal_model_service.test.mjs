import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03md_pangola_conrad_seasonal_model_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://escholarship.mcgill.ca/downloads/tm70mw564.pdf#page=57");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.growth_kg_dm_ha_day[i]*d.model_days*d.utilization_assumption,d.modeled_useful_kg_ha[i]);near(d.modeled_useful_kg_ha[1]-d.modeled_useful_kg_ha[0],d.conditional_dry_range_kg_ha);near(d.modeled_useful_kg_ha[0]*d.cp_fraction_assumption,d.low_dry_derived_cp_kg);assert.ok(d.low_dry_printed_cp_kg!==d.low_dry_derived_cp_kg);assert.equal(d.measured_irrigation_l,null);assert.equal(d.local_delivery_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
