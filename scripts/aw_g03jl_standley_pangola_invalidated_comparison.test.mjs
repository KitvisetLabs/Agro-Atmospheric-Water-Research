import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jl_standley_pangola_invalidated_comparison.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.daf.qld.gov.au/id/eprint/11713/1/QJAAS_38%5B2%5D_1981_pp163-177_standley.pdf#page=5");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.pangola_dm_kg_ha/d.signal_dm_kg_ha,d.pangola_signal_ratio);near(d.signal_dm_kg_ha-d.pangola_dm_kg_ha,d.delta_kg_ha);near(d.days_reported_low_water_potential/d.days_period,93/156);assert.equal(d.subsequent_species_comparison_valid,false);assert.equal(d.actual_irrigation_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
