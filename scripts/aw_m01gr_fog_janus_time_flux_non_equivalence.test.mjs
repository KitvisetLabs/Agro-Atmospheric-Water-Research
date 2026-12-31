import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gr_fog_janus_time_flux_non_equivalence.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsomega.5c01849");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.hydrophilic_min_ms/d.janus_absorption_ms,d.minimum_time_ratio);assert.ok(d.minimum_time_ratio>d.flux_ratio);near(d.synthetic_baseline_l*d.flux_ratio,d.synthetic_janus_l);assert.equal(d.actual_field_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
