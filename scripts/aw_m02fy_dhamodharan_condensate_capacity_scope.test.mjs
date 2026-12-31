import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fy_dhamodharan_condensate_capacity_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.tsep.2025.103255");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.split_L_h[i]/d.split_TR,d.conditional_split_L_h_TR[i]);near(d.packaged_L_h/d.packaged_TR,d.conditional_pack_L_h_TR);assert.equal(d.cold_storage_time_scope,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
