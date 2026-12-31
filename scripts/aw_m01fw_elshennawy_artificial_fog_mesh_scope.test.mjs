import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fw_elshennawy_artificial_fog_mesh_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s11269-023-03644-4");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.collected_g[i]/d.test_minutes,d.conditional_g_min[i]);near(d.collected_g[0]/d.collected_g[2],d.conditional_peak_vs_last);assert.equal(d.actual_atmospheric_supply,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
