import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ld_lehky_lab_yield_vs_theoretical_ceiling.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/WO2012069901A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.author_lab_l_10h/d.author_theory_l_10h,d.conditional_ratio);near(d.author_theory_l_10h-d.author_lab_l_10h,d.conditional_gap_l);assert.equal(d.actual_matched_energy,null);assert.equal(d.actual_matched_area,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
