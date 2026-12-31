import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fy_sleiti_capture_release_collection.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.seppur.2020.117921");});
test('source arithmetic and negative controls',()=>{near(d.captured_g-d.released_g,305);near(d.released_g-d.collected_g,53);near(d.collected_g/d.captured_g,d.conditional_capture_to_collected);near(d.collected_g/d.released_g,d.conditional_release_to_collected);near(d.collected_g/(d.silica_g/1000),d.conditional_collected_g_kg);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
