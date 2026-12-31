import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fm_fog_throughfall_media.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://waseda.elsevierpure.com/en/publications/fog-water-throughfall-and-bulk-precipitation-chemistry-and-a-newl/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(d.pH_by_medium.throughfall-d.pH_by_medium.fog),d.fog_to_throughfall_activity_ratio);near(10**(d.pH_by_medium.bulk_precipitation-d.pH_by_medium.fog),d.fog_to_bulk_activity_ratio);assert.notEqual(d.pH_by_medium.fog,d.pH_by_medium.bulk_precipitation);assert.equal(d.qualified_batch,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
