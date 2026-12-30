import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04cb_napolitano_isotope_volume_missingness.json',import.meta.url),'utf8'));
test('AW-M04CB control 1',()=>{assert.equal(d.collected_samples-d.measured_carbon_isotope,2);assert.equal(d.event3_collected-d.event3_measured,2);});
test('AW-M04CB control 2',()=>{assert.ok(d.conditional_event3_coverage<d.conditional_overall_coverage);});
test('AW-M04CB control 3',()=>{assert.equal(d.actual_missing_isotope_values,null);assert.equal(d.actual_potability,null);assert.equal(d.accepted,null);});
