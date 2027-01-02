import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lw_las_tunas_fog_denominator_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.upeu.edu.pe/items/ae9730f4-de40-492a-9684-bd104d18db05");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.computed_improvement_pct,(d.volume80_l-d.volume50_l)/d.volume50_l*100);near(d.mean80_l_m2_month,d.volume80_l/d.area_each_m2/d.months);near(d.mean50_l_m2_month,d.volume50_l/d.area_each_m2/d.months);assert.ok(Math.abs(d.reported_improvement_pct-d.computed_improvement_pct)>7);assert.equal(d.paired_efficiency_definition,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
