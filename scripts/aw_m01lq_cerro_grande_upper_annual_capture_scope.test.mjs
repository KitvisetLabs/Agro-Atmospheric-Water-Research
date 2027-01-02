import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lq_cerro_grande_upper_annual_capture_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fao.org/newsroom/story/capturing-fog-to-make-water/en");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.upper_year_l/d.mesh_m2/d.conditional_calendar_days,d.conditional_upper_daily_l_m2);near(d.addition_expected_year_l_gt/d.addition_m2/d.conditional_calendar_days,d.addition_expected_daily_l_m2_gt);assert.equal(d.addition_overlap_unknown,true);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
