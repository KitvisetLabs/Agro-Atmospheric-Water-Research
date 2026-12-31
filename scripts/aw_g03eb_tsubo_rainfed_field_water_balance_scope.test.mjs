import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03eb_tsubo_rainfed_field_water_balance_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-G03EB source identity',()=>{assert.equal(d.id,'AW-G03EB');assert.equal(d.source,'https://doi.org/10.1007/s10333-026-01087-2');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-G03EB arithmetic and adverse',()=>{d.selected_rows_mm.forEach((v,i)=>{near(v.R-v.ET,d.conditional_R_minus_ET_mm[i]);near(v.D+v.L,d.conditional_D_plus_L_mm[i]);near(v.R-v.ET-v.D-v.L,d.conditional_closure_mm[i]);near(d.conditional_closure_mm[i],v.S);near(v.S*1600,d.conditional_storage_change_L_rai[i]);});assert.ok(d.conditional_R_minus_ET_mm[0]>0&&d.conditional_closure_mm[0]<0);assert.ok(d.conditional_R_minus_ET_mm[2]<0&&d.conditional_closure_mm[2]>0);near(d.prior_pangola_pumped_event_L_rai/1600,d.conditional_prior_pangola_equivalent_mm);d.selected_rows_mm.slice(0,2).forEach((v,i)=>near(v.S+d.conditional_prior_pangola_equivalent_mm,d.synthetic_unchanged_flow_delta_KhonKaen_mm[i]));assert.equal(d.actual_local_deficit,null);assert.equal(d.actual_marginal_crop_response,null);assert.equal(d.actual_qualified_awg_makeup_L,null);assert.equal(d.actual_lcow,null);});
test('AW-G03EB evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
