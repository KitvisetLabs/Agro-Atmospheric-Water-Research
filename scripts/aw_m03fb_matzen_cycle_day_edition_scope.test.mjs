import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fb_matzen_cycle_day_edition_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M03FB source scope',()=>{assert.equal(d.id,'AW-M03FB');assert.equal(d.source,'https://doi.org/10.1016/j.ceja.2026.101619');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M03FB arithmetic and adverse',()=>{near(24/d.reported_cycle_h_range[1],d.synthetic_1_cycle_L_m2_to_day[0]);near(24/d.reported_cycle_h_range[0],d.synthetic_1_cycle_L_m2_to_day[1]);assert.equal(d.independent_study_count,1);assert.equal(d.observed_same_cycle_conversion,null);});
test('AW-M03FB unresolved acceptance',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
