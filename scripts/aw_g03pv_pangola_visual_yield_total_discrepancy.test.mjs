import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pv_pangola_visual_yield_total_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ainfo.cnptia.embrapa.br/digital/bitstream/item/198389/1/Niveis-de-NPK-em-capim-pangola.pdf#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.site_mean_annual_rain_mm*10000,d.conditional_gross_rain_l_ha);near(d.n0_years_kg_ha.reduce((a,b)=>a+b),d.n0_sum);near(d.n0_sum-d.n0_printed_total,d.n0_difference);near(d.k60_years_kg_ha.reduce((a,b)=>a+b),d.k60_sum);near(d.k60_sum-d.k60_printed_total,d.k60_difference);assert.ok(d.year_cut_counts[0]!==d.year_cut_counts[1]);assert.equal(d.total_aggregation_hold,true);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
