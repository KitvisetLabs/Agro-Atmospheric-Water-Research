import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ea_hamidi_battery_state_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02EA source identity',()=>{assert.equal(d.id,'AW-M02EA');assert.equal(d.source,'https://doi.org/10.30574/wjarr.2025.25.1.0154');});
test('AW-M02EA arithmetic and adverse',()=>{assert.equal(d.soc_start-d.soc_end,d.conditional_soc_drop_pct);assert.notEqual(d.prose_consumption_pct,d.conditional_soc_drop_pct);assert.ok(d.conditional_battery_sec82>d.conditional_battery_sec81);});
test('AW-M02EA evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
