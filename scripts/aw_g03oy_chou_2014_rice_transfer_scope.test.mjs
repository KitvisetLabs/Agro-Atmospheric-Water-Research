import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03oy_chou_2014_rice_transfer_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03OY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://acsess.onlinelibrary.wiley.com/doi/10.2134/agronj13.0497");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.reported_groundwater_as_max_ug_l/d.reported_groundwater_as_min_ug_l,d.conditional_range_ratio);near(d.reported_groundwater_as_min_ug_l*1000/1000,d.conditional_1000l_loading_mg[0]);near(d.reported_groundwater_as_max_ug_l*1000/1000,d.conditional_1000l_loading_mg[1]);assert.ok(d.reported_root_shoot_tf_upper_bound<1);assert.equal(d.actual_grain_as,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
