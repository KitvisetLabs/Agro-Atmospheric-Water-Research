import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ie_zhang_size_resolved_fog.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S1352231021004891");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.samples/d.events,d.mean_samples_event);assert.ok(d.reported_small_diameter_um_max<d.reported_large_diameter_um_min);assert.equal(d.actual_qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
