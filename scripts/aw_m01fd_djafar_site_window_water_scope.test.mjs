import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fd_djafar_site_window_water_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.18280/ijht.430121");});
test('source-scope arithmetic and controls',()=>{for(let i=1;i<3;i++)near(d.reported_site_mL_window[i]/d.reported_site_mL_window[0],d.conditional_outside_to_lab_fraction[i-1]);for(let i=0;i<3;i++)near(d.reported_site_mL_window[i]/1000*d.synthetic_daily_runtime_h,d.synthetic_unchanged_window_L_day[i]);assert.equal(d.actual_calendar_daily_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
