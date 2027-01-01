import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kp_villasante_peru_collector_spread.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.scielo.cl/pdf/idesia/v40n2/0718-3429-idesia-40-02-77.pdf#page=4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.n1_accum_l/d.area_m2,d.n1_l_m2);near(d.n4_accum_l/d.area_m2,d.n4_l_m2);near(d.n1_accum_l/d.n4_accum_l,d.ratio);near(d.study_mean_l_per_collector_month/d.area_m2,d.mean_l_m2_month);assert.equal(d.actual_local_harvest,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
