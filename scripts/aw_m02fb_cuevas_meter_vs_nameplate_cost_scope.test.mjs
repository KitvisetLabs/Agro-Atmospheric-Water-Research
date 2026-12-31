import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fb_cuevas_meter_vs_nameplate_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.4067/s0717-92002025000300285");});
test('source-scope arithmetic and controls',()=>{near(d.annual_2021_L_plant/(d.drippers_per_plant*d.dripper_nominal_L_h),d.conditional_runtime_h);assert.ok(d.synthetic_raw_L[0]>d.synthetic_raw_L[1]);for(let i=0;i<2;i++)near(d.synthetic_cost_THB[i]/(d.synthetic_raw_L[i]*d.synthetic_qualified_fraction[i]),d.synthetic_cost_THB_per_qualified_L[i]);assert.ok(d.synthetic_cost_THB_per_qualified_L[0]>d.synthetic_cost_THB_per_qualified_L[1]);assert.equal(d.actual_LCOW,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
