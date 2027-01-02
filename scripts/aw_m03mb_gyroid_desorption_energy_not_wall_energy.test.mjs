import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03mb_gyroid_desorption_energy_not_wall_energy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03MB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/40700344/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.reported_desorption_kj_kg/3600,d.conditional_desorption_kwh_kg);near(d.reported_production_kg_kg_day/d.uptake_g_g,d.conditional_uptake_equivalents);near(d.desorption_rate_kg_m2_s*3600,d.conditional_desorption_rate_kg_m2_hour);assert.equal(d.wall_energy_verified,null);assert.equal(d.qualified_liquid_verified,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
