import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nr_liu_pangola_agrivoltaic_yield_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tlri.gov.tw/view.php?id=2287&subtheme=&theme=livestock_research");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.partial_shade_mixed_dm_t_ha/d.unshaded_mixed_dm_t_ha,d.conditional_ratio);near((d.unshaded_mixed_dm_t_ha-d.partial_shade_mixed_dm_t_ha)*1000*.16,d.conditional_difference_kg_rai);assert.ok(d.conditional_ratio!==d.modeled_relative_yield);assert.equal(d.actual_pangola_only_yield,null);assert.equal(d.actual_water_input_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
