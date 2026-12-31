import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fd_elidrissi_condensate_cost_endpoint_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.cej.2025.171587");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<2;i++){near(d.synthetic_released_kg*d.synthetic_capture_fraction[i]*d.synthetic_quality_fraction[i],d.synthetic_qualified_kg[i]);near(d.synthetic_cost_THB[i]/d.synthetic_qualified_kg[i],d.synthetic_cost_THB_qualified_kg[i]);}assert.ok(d.synthetic_capture_fraction[1]>d.synthetic_capture_fraction[0]);assert.ok(d.synthetic_qualified_kg[1]<d.synthetic_qualified_kg[0]);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
