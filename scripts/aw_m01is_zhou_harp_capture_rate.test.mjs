import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01is_zhou_harp_capture_rate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S1385894725065301");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rate_mg_cm2_min*60*10000/1e6,d.converted_kg_m2_h);near(d.rate_mg_cm2_min*60*100/1000,d.conditional_100cm2_ml_h);assert.equal(d.full_field_recovery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
