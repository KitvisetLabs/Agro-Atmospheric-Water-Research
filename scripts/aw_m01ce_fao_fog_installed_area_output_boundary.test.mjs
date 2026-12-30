import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ce_fao_fog_installed_area_output_boundary.json',import.meta.url),'utf8'));
test('AW-M01CE source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M01CE calculated boundaries',()=>{assert.ok(d.derived_current_upper_L_m2_calendar_day<d.derived_expansion_expected_floor_L_m2_calendar_day);assert.equal(d.actual_additional_output,null);assert.equal(d.actual_monthly_output,null);});
test('AW-M01CE no acceptance promotion',()=>{assert.equal(d.accepted,null);});
