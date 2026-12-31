import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04el_ikeura_pvc_contact_detection_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M04EL source identity',()=>{assert.equal(d.id,'AW-M04EL');assert.equal(d.source,'https://doi.org/10.1007/s10333-026-01087-2');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M04EL arithmetic and adverse',()=>{assert.deepEqual(Array.from({length:d.reported_tap_samples+1},(_,i)=>i).filter(i=>Math.round(100*i/d.reported_tap_samples)===d.reported_benzyl_chloride_detect_pct),d.conditional_nearest_integer_count_candidates);near(d.reported_historical_tap_max_ug_L/d.reported_paper_comparison_ug_L,d.conditional_paper_reference_ratio);assert.equal(d.actual_tap_detect_count,null);assert.equal(d.actual_greenhouse_leachate_concentration,null);assert.equal(d.actual_irrigation_qualification,null);assert.equal(d.actual_potability,null);});
test('AW-M04EL evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
