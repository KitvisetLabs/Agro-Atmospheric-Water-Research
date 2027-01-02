import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03mf_anu_cycle_projection.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03MF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://openresearch-repository.anu.edu.au/bitstreams/a650343a-5bea-4318-adbd-93726ad01d20/download");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.cycles*(d.uptake_min+d.release_min)/60,d.sequence_h);near(1440/(d.uptake_min+d.release_min),d.full_equivalent_cycle_day);near(d.projection_g_g_day/d.full_equivalent_cycle_day,d.conditional_g_g_cycle);assert.equal(Math.floor(d.full_equivalent_cycle_day),20);assert.equal(d.liquid_recovery,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
