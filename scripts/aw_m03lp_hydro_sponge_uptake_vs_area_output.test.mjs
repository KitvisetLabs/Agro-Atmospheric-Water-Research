import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lp_hydro_sponge_uptake_vs_area_output.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/adfm.202500679");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.source_uptake_g_g[2]/d.source_uptake_g_g[0],d.uptake_ratio_80_30);near(1-d.source_evaporation_energy_reduction_pct/100,d.conditional_evaporation_normalized);assert.ok(d.source_storage_material!==d.source_uptake_material);assert.equal(d.actual_sorbent_loading_kg_m2,null);assert.equal(d.actual_system_energy_kwh_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
