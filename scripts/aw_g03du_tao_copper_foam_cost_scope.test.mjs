import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03du_tao_copper_foam_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03DU source identity',()=>{assert.equal(d.id,'AW-G03DU');assert.equal(d.source,'https://doi.org/10.1021/acsami.6c14519');});
test('AW-G03DU arithmetic and adverse',()=>{assert.ok(Math.abs(d.reported_sec_kwh_l*d.synthetic_tariff_usd_kwh-d.conditional_energy_only_usd_l)<1e-12);assert.ok(Math.abs(d.conditional_energy_only_usd_l/d.synthetic_qualified_fraction-d.conditional_energy_per_qualified_l)<1e-12);assert.equal(d.actual_paid_lcow,null);});
test('AW-G03DU evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
