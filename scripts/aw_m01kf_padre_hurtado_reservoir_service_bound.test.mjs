import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kf_padre_hurtado_reservoir_service_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/past-projects/chile-padre-hurtado");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reservoir_m3*1000,d.conditional_reservoir_l);near(d.conditional_reservoir_l/d.reported_daily_supply_l,d.conditional_fill_days_empty_no_draw);near(d.reported_daily_supply_l/d.collectors,d.conditional_equal_collector_l_day);assert.equal(d.actual_storage_turnover,null);assert.equal(d.current_operation,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
