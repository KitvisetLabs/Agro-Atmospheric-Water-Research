import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ek_casallas_use_qualification_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M04EK source identity',()=>{assert.equal(d.id,'AW-M04EK');assert.equal(d.source,'https://doi.org/10.1016/j.compag.2024.108666');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M04EK arithmetic and adverse',()=>{assert.equal(d.reported_sites_count,2);assert.equal(d.illustrative_possible_nonzero_site_allocations[0]+d.illustrative_possible_nonzero_site_allocations[1],d.reported_test_count_total);assert.equal(d.conditional_equal_split_only*d.reported_sites_count,d.reported_test_count_total);assert.equal(d.actual_site_sample_counts,null);assert.equal(d.actual_end_use_water_quality_panel,null);assert.equal(d.actual_human_consumption_clearance,null);assert.equal(d.actual_pangola_rice_irrigation_clearance,null);});
test('AW-M04EK evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
