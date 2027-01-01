import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pg_bhattacharya_rice_variety_translocation_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s10333-009-0180-z");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.irrigation_total_as_mg_l_range[i]*d.synthetic_l,d.conditional_total_as_input_mg_range[i]);near(d.high_yield_variety_translocation[0]-d.local_variety_translocation[1],d.conditional_min_gap);assert.ok(d.conditional_min_gap>0);assert.equal(d.actual_local_crop_uptake,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
