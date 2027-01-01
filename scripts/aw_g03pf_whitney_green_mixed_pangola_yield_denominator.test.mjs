import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pf_whitney_green_mixed_pangola_yield_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www3.ctahr.hawaii.edu/oc/freepubs/pdf/DP-27.pdf#page=30");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.mixed_45cm_dm_kg_ha_year-d.mixed_90cm_dm_kg_ha_year,d.mixed_45_vs_90_total_difference_kg_ha_year);near(d.mixed_45cm_dm_kg_ha_year/d.mixed_90cm_dm_kg_ha_year,d.mixed_45_vs_90_total_ratio);near(d.mixed_45cm_dm_kg_ha_year*(1-d.legume_fraction_gt),d.conditional_pangola_component_lt_kg_ha_year);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
