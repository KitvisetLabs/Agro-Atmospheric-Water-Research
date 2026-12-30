import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02em_campos_hydrocell_time_power_scope.json',import.meta.url),'utf8'));
test('AW-M02EM source identity',()=>{assert.equal(d.id,'AW-M02EM');assert.equal(d.source,'https://doi.org/10.1038/s41545-025-00534-7');});
test('AW-M02EM arithmetic and adverse',()=>{assert.equal(d.reported_pv_panels*d.reported_each_w,d.nominal_total_w);assert.equal(24-d.adsorption_h-d.desorption_h,d.unassigned_day_h);assert.equal(d.actual_matched_energy_kwh,null);});
test('AW-M02EM evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
