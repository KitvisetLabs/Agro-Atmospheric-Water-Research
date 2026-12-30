import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dv_ajiwiguna_cross_source_energy_scope.json',import.meta.url),'utf8'));
test('AW-G03DV source identity',()=>{assert.equal(d.id,'AW-G03DV');assert.equal(d.source,'https://doi.org/10.1088/1742-6596/3188/1/012024');});
test('AW-G03DV arithmetic and adverse',()=>{assert.ok(Math.abs(d.reported_sec_kwh_l*d.synthetic_tariff_usd_kwh-d.conditional_electricity_usd_l)<1e-12);assert.ok(Math.abs(d.conditional_electricity_usd_l/d.synthetic_accepted_fraction-d.conditional_cost_per_accepted_l)<1e-12);assert.equal(d.actual_lcow,null);});
test('AW-G03DV evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
