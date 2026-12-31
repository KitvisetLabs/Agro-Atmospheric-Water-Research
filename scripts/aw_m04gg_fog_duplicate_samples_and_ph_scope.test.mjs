import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gg_fog_duplicate_samples_and_ph_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/1352-2310(95)00153-P");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.mountain_fog_samples/2,d.conditional_pairs);near(d.mountain_fog_samples/d.analyses,d.fog_share_analyses);near(10**(d.roundtop_precip_pH-d.roundtop_fog_pH),d.roundtop_fog_precip_activity_proxy);near(10**(d.tremblant_precip_pH-d.tremblant_fog_pH),d.tremblant_fog_precip_activity_proxy);assert.equal(d.actual_independent_events,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
