import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lb_yaghi_2024_patent_energy_source_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US12000122B2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_hours/d.reported_cycles*d.estimated_avg_w,d.recomputed_unrounded_cycle_wh);near(d.recomputed_unrounded_cycle_wh*d.reported_cycles,d.printed_total_wh);near(d.printed_total_wh-d.printed_cycle_wh*d.reported_cycles,d.recomputed_rounding_residual_wh);near(d.estimated_solar_wh/d.printed_total_wh,d.conditional_solar_fraction);near(d.printed_total_wh-d.estimated_solar_wh,d.conditional_energy_gap_wh);assert.equal(d.actual_storage_state,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
