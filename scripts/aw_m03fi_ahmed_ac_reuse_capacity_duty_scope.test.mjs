import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fi_ahmed_ac_reuse_capacity_duty_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.26480/wcm.04.2025.774.778");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<2;i++)near(d.tested_condensate_L_h[i]/d.tested_refrigeration_tons[i],d.conditional_L_h_per_refrigeration_ton[i]);near(d.installed_counts.reduce((a,v,i)=>a+v*d.tested_condensate_L_h[i],0),d.synthetic_all_on_L_h);assert.ok(d.synthetic_all_on_L_h>d.reported_site_range_L_h[1]);assert.equal(d.actual_joint_run_time_h,null);assert.equal(d.actual_qualified_irrigation_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
