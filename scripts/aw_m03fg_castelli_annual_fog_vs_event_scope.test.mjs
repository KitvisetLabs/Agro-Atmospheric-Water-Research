import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fg_castelli_annual_fog_vs_event_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jaridenv.2022.104884");});
test('source-scope arithmetic and controls',()=>{near(d.best_annual_mean_L_m2_d*365,d.conditional_best_365_L_m2);near(d.reported_peak_L_m2_d/d.best_annual_mean_L_m2_d,d.conditional_peak_to_mean);near(d.mesh_total_lower_bound_m2/d.subsequent_locations,d.conditional_location_mean_mesh_lower_bound);assert.equal(d.actual_delivered_crop_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
