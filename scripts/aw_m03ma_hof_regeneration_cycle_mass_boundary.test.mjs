import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ma_hof_regeneration_cycle_mass_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03MA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/42418673/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.uptake_g_g*30,d.conditional_30_cycle_kg_kg_day);near(d.reported_water_yield_l_kg_day_approx/d.uptake_g_g,d.conditional_full_uptake_cycle_equivalents);assert.ok(d.conditional_full_uptake_cycle_equivalents>30);assert.equal(d.liquid_capture_verified,null);assert.equal(d.wall_energy_verified,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
