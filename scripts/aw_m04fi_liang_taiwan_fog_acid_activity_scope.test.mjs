import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fi_liang_taiwan_fog_acid_activity_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2134/jeq2007.0410");});
test('source arithmetic and negative controls',()=>{near(10**(d.median_pH_rain-d.median_pH_fog),d.conditional_H_activity_ratio);assert.ok(d.fog_hours<d.foggy_days*24);assert.equal(d.actual_local_clearance,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
