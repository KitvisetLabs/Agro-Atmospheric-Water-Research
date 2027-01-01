import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nh_liao_pangola_age_control_buu_method_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://kmweb.moa.gov.tw/redirect_files.php?id=8773#page=5");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.plot_area_m2,5*6);for(let i=0;i<3;i++)near(d.spring_dry_yield_kg_m2[i]*1600,d.conditional_dry_yield_kg_rai[i]);for(let i=0;i<2;i++){near(d.summer_dry_yield_kg_m2[i]*1600,d.conditional_summer_kg_rai[i]);assert.ok(d.buu_pf_standard_kpa[i]<d.buu_printed_magnitude_kpa[i]);}assert.equal(d.buu_full_methods_retrieved,false);assert.equal(d.buu_full_table_retrieved,false);assert.equal(d.actual_setpoint,null);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
