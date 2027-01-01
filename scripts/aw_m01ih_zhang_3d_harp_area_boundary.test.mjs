import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ih_zhang_3d_harp_area_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/adfm.202408522");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_g_cm2_min*600,d.converted_kg_m2_h);assert.equal(d.projected_area_basis,null);assert.equal(d.seasonal_harvest,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
