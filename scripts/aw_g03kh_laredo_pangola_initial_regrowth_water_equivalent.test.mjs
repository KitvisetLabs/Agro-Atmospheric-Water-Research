import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kh_laredo_pangola_initial_regrowth_water_equivalent.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.cambridge.org/core/services/aop-cambridge-core/content/view/D06B1430695B081262962CE149DA440F/S0007114575001171a.pdf/div-class-title-the-effect-of-pelleting-on-the-voluntary-intake-and-digestibility-of-leaf-and-stem-fractions-of-three-grasses-div.pdf#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.plot_m2*d.reported_initial_irrigation_equivalent_mm,d.conditional_plot_l);near(1600*d.reported_initial_irrigation_equivalent_mm,d.conditional_rai_l);near(d.conditional_rai_l/d.pangola_regrowth_days,d.conditional_average_l_per_rai_day);assert.equal(d.actual_total_crop_water_l,null);assert.equal(d.actual_awg_crop_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
