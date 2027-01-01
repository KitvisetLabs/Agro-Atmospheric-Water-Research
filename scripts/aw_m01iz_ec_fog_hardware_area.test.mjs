import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01iz_ec_fog_hardware_area.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://aei.pitt.edu/36168/1/A2161.pdf#page=110");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.total_m2/d.screens,d.mean_m2);assert.equal(d.individual_area,null);assert.equal(d.collected_liters,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
