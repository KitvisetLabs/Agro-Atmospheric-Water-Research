import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fd_casallas_hydro_crop_water_origin_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M03FD source identity',()=>{assert.equal(d.id,'AW-M03FD');assert.equal(d.source,'https://doi.org/10.1016/j.compag.2024.108666');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M03FD arithmetic and adverse',()=>{d.synthetic_recovered_crop_water_L.forEach((v,i)=>{near(d.illustrative_same_gross_condensate_L-v,d.synthetic_external_origin_residual_L[i]);near(d.synthetic_external_origin_residual_L[i]/d.illustrative_same_gross_condensate_L,d.synthetic_net_origin_ratio[i])});assert.equal(d.actual_molecular_origin,null);assert.equal(d.actual_displaced_external_makeup_L,null);assert.equal(d.actual_local_qualified_water,null);});
test('AW-M03FD evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
