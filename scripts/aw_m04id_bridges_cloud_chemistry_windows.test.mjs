import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04id_bridges_cloud_chemistry_windows.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04ID");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://research-portal.uea.ac.uk/en/publications/aerosol-precipitation-and-cloud-water-chemistry-observations-on-t/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.conditional_first_months+d.second_calendar_labels+d.conditional_gap_labels,d.conditional_full_labels);assert.equal(d.actual_sampling_frequency,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
