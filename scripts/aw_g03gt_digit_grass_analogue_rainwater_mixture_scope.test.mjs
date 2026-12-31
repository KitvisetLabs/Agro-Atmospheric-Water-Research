import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gt_digit_grass_analogue_rainwater_mixture_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.agwat.2021.107266");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.pure_digit_rw_product_kg_ha_mm/10,d.pure_digit_rw_product_kg_m3);near(d.pure_digit_et_mm*10,d.pure_digit_et_m3_ha);near(d.pure_digit_extract_mm*10,d.pure_digit_extract_m3_ha);near(d.synthetic_mix_total_kg*(1-d.mixture_lucerne_share_gt),d.synthetic_other_mass_lt);assert.equal(d.actual_Pangola_AWG_water_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
