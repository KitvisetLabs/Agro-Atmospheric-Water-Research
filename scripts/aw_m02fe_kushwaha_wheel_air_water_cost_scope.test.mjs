import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fe_kushwaha_wheel_air_water_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.solmat.2024.113288");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<2;i++){near(d.reported_air_flow_kg_h[i]*d.conditional_window_h*d.reported_base_humidity_ratio_g_per_kg_dry_air/1000,d.conditional_inlet_vapor_kg[i]);near(d.reported_selected_L[i]/d.conditional_inlet_vapor_kg[i],d.conditional_apparent_yield_mass_fraction[i]);near(d.reported_selected_L[i]*d.synthetic_accepted_fraction[i],d.synthetic_qualified_L[i]);near(d.synthetic_cost_THB[i]/d.synthetic_qualified_L[i],d.synthetic_THB_L[i]);}assert.ok(d.synthetic_THB_L[1]>d.synthetic_THB_L[0]);assert.equal(d.actual_LCOW,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
