import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fx_moncuquet_flow_versus_efficiency.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosres.2022.106312");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.synthetic_collected_L_m2_h[i]/d.synthetic_incoming_L_m2_h[i],d.synthetic_efficiency[i]);assert.ok(d.synthetic_collected_L_m2_h[1]>d.synthetic_collected_L_m2_h[0]&&d.synthetic_efficiency[1]<d.synthetic_efficiency[0]);assert.equal(d.actual_local_capture,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
