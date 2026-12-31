import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gn_fog_collector_flow_direction_efficiency.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.nature.com/articles/s41598-022-08701-3.pdf#page=7");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.unidirectional_eff_percent-d.bidirectional_eff_percent,d.delta_pp);near(d.unidirectional_eff_percent/d.bidirectional_eff_percent,d.ratio);near(d.synthetic_generated_l*d.bidirectional_eff_percent/100,d.synthetic_capture_l[0]);near(d.synthetic_generated_l*d.unidirectional_eff_percent/100,d.synthetic_capture_l[1]);assert.equal(d.actual_added_fan_energy,null);assert.equal(d.actual_qualified_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
