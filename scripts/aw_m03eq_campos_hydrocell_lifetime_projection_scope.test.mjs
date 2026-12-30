import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03eq_campos_hydrocell_lifetime_projection_scope.json',import.meta.url),'utf8'));
test('AW-M03EQ source identity',()=>{assert.equal(d.id,'AW-M03EQ');assert.equal(d.source,'https://doi.org/10.1038/s41545-025-00534-7');});
test('AW-M03EQ arithmetic and adverse',()=>{assert.equal(d.forecast_cycles_lower/d.conditional_cycles_per_day,d.conditional_forecast_days);assert.ok(d.conditional_forecast_days>d.reported_pilot_days);assert.equal(d.actual_lifetime_cycles,null);});
test('AW-M03EQ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
