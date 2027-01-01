import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hr_schemenauer_oman_overlapping_sample_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2012/11/Chemistry-of-fog-water-Arabian-Peninsula-1992.pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sample_10_cl_ppm/d.sample_15_cl_ppm,d.ratio);assert.equal(Math.min(d.sample_10_window_minutes[1],d.sample_15_window_minutes[1])-Math.max(d.sample_10_window_minutes[0],d.sample_15_window_minutes[0]),d.overlap_minutes);assert.equal(d.qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
