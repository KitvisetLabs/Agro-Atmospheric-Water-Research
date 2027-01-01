import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ku_sabino_2001_monte_verde_project_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01KU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2023/04/i-Sabino-2001-Potential-Regions.pdf#page=4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.planned_collectors*d.planned_mesh_m2_each*d.assumed_l_m2_day,d.projected_l_day);near(d.reported_project_usd/d.projected_l_day,d.conditional_capex_per_projected_l_day_usd);assert.ok(Math.abs(d.projected_l_day/1000-d.reported_approx_m3_day)<5);assert.equal(d.actual_built_count,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
