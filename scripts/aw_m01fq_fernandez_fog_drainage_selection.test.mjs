import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fq_fernandez_fog_drainage_selection.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosres.2024.107869");});
test('source arithmetic and negative controls',()=>{assert.equal(d.eligible-d.over100,d.retained);near(d.retained/d.all_events,d.retained_fraction);near(.538-.431,d.conditional_r2_delta);assert.notEqual(d.mesh_pct,d.mean_collector_pct);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
