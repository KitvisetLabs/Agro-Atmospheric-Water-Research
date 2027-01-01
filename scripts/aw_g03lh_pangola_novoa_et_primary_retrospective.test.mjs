import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lh_pangola_novoa_et_primary_retrospective.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.engormix.com/ganaderia/pasturas-tropicales/evapotranspiracion-etpc-pasto-pangola_a44642/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.dry_peak_mm_day*d.liters_rai_mm,d.dry_conditional_l_rai_day);near(d.rainy_peak_mm_day*d.liters_rai_mm,d.rainy_conditional_l_rai_day);near(d.regimen56_mm/(1+d.reported_relative_excess),d.conditional_regimen70_mm);near(d.regimen56_mm-d.conditional_regimen70_mm,d.conditional_difference_mm);assert.equal(d.actual_regimen70_mm,null);assert.equal(d.actual_local_demand,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
