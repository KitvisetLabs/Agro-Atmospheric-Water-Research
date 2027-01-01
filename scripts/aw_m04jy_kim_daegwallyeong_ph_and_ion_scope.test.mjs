import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jy_kim_daegwallyeong_ph_and_ion_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://m.riss.kr/search/detail/DetailView.do?control_no=5e08b6e1fe4bf442ffe0bdc3ef48d419&p_mat_type=1a0202e37d52c72d");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(d.reported_arithmetic_ph-d.reported_from_mean_H_ph),d.conditional_activity_ratio);near(d.indexed_sulfate_ueq_l/d.indexed_nitrate_ueq_l,d.conditional_equivalent_ratio);assert.equal(d.actual_grain_or_water_qualification,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
