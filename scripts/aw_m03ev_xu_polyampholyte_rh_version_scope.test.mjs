import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ev_xu_polyampholyte_rh_version_scope.json',import.meta.url),'utf8'));
test('AW-M03EV source identity',()=>{assert.equal(d.id,'AW-M03EV');assert.equal(d.source,'https://doi.org/10.1038/s41467-026-79345-4');});
test('AW-M03EV arithmetic and adverse',()=>{assert.ok(Math.abs(d.publisher_index_rh_pct-d.aip_abstract_rh_pct-d.conditional_label_gap_pp)<1e-10);assert.equal(d.pdf_body_rh_pct,d.publisher_index_rh_pct);assert.ok(d.conditional_minutes_per_cycle>23);assert.equal(d.actual_raw_weather,null);});
test('AW-M03EV evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
