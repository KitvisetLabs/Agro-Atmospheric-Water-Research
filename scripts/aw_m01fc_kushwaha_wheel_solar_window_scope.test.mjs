import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fc_kushwaha_wheel_solar_window_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.solmat.2024.113288");});
test('source-scope arithmetic and controls',()=>{near(d.reported_operating_hours[1]-d.reported_operating_hours[0],d.conditional_window_h);for(let i=0;i<3;i++)near(d.reported_selected_yield_L_day[i]/d.conditional_window_h,d.conditional_window_mean_L_h[i]);for(let i=1;i<3;i++)near(100*(d.reported_selected_yield_L_day[i]/d.reported_selected_yield_L_day[0]-1),d.conditional_delta_percent[i-1]);assert.equal(d.actual_weekly_total_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
