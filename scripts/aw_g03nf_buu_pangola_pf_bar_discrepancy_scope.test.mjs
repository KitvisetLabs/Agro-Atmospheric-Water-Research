import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nf_buu_pangola_pf_bar_discrepancy_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tlri.gov.tw/view.php?id=1910&subtheme=&theme=livestock_research");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(10**d.source_treatment_pf.B[i]*d.standard_water_head_kpa_per_cm,d.standard_B_magnitudes_kpa[i]);near(Math.abs(d.source_B_printed_bar[i])*d.bar_kpa,d.printed_B_magnitudes_kpa[i]);near(d.printed_B_magnitudes_kpa[i]-d.standard_B_magnitudes_kpa[i],d.endpoint_discrepancy_kpa[i]);assert.ok(d.endpoint_discrepancy_kpa[i]>0);}assert.equal(d.early_treatment_growth_significant,false);assert.equal(d.later_C_A254_dry_mass_below_B,true);assert.equal(d.actual_operational_setpoint,null);assert.equal(d.local_field_demand_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
