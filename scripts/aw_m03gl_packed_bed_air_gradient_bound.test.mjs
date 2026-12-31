import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gl_packed_bed_air_gradient_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0960-1481(01)00112-4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_air_moisture_g_kg[0]*d.synthetic_air_kg/1000,1.1);near(d.reported_air_moisture_g_kg[1]*d.synthetic_air_kg/1000,1.15);near((d.reported_air_moisture_g_kg[1]-d.reported_air_moisture_g_kg[0])*d.synthetic_air_kg/1000,.05);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
