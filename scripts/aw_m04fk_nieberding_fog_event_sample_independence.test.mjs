import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fk_nieberding_fog_event_sample_independence.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.4209/aaqr.2017.01.0060");});
test('source arithmetic and negative controls',()=>{near(d.samples/d.major_events,d.conditional_sample_event_ratio);near(10**(d.event_median_pH[1]-d.event_median_pH[0]),d.conditional_activity_ratio);assert.equal(d.actual_local_assay,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
