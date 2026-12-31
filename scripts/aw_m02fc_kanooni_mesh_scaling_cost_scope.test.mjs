import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fc_kanooni_mesh_scaling_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2166/ws.2023.217");});
test('source-scope arithmetic and controls',()=>{near(d.reported_design_lfc_count*d.lfc_area_m2,d.conditional_mesh_m2);near(d.conditional_mesh_m2*d.reported_fog_day_L_m2,d.conditional_raw_fog_day_L);near(d.conditional_mesh_m2*289/225,d.conditional_raw_calendar_day_L);near(d.conditional_raw_calendar_day_L*d.synthetic_qualified_fraction,d.synthetic_qualified_day_L);near(d.synthetic_cost_THB/d.synthetic_qualified_day_L,d.synthetic_THB_L);assert.equal(d.actual_LCOW,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
