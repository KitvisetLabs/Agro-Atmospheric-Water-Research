import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fa_ikeura_solar_fan_qualified_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M02FA source identity',()=>{assert.equal(d.id,'AW-M02FA');assert.equal(d.source,'https://doi.org/10.1007/s10333-026-01087-2');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M02FA arithmetic and adverse',()=>{d.reported_ratio_cold_warm_approx.forEach((v,i)=>{near(d.synthetic_equal_ET_L*v,d.synthetic_raw_L[i]);near(d.synthetic_equal_period_cost_THB/d.synthetic_raw_L[i],d.synthetic_raw_cost_THB_L[i]);near(d.synthetic_raw_L[i]*d.synthetic_accepted_fraction_cold_warm[i],d.synthetic_accepted_L[i]);near(d.synthetic_equal_period_cost_THB/d.synthetic_accepted_L[i],d.synthetic_qualified_cost_THB_L[i])});assert.ok(d.synthetic_raw_cost_THB_L[0]<d.synthetic_raw_cost_THB_L[1]);assert.ok(d.synthetic_qualified_cost_THB_L[0]>d.synthetic_qualified_cost_THB_L[1]);near(d.reported_ratio_cold_warm_approx[1]/d.reported_ratio_cold_warm_approx[0],d.conditional_equal_raw_cost_warm_to_cold_cost_ratio);assert.equal(d.actual_fan_electrical_kWh,null);assert.equal(d.actual_lcow,null);});
test('AW-M02FA evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
