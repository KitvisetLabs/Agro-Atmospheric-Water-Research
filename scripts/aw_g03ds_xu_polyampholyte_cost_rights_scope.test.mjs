import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ds_xu_polyampholyte_cost_rights_scope.json',import.meta.url),'utf8'));
test('AW-G03DS source identity',()=>{assert.equal(d.id,'AW-G03DS');assert.equal(d.source,'https://doi.org/10.1038/s41467-026-79345-4');});
test('AW-G03DS arithmetic and adverse',()=>{assert.ok(Math.abs(d.reported_sorbent_usd_kg*d.approx_loading_kg-d.conditional_sorbent_only_usd)<1e-12);assert.ok(Math.abs(d.reported_sec_kwh_l*d.synthetic_tariff_usd_kwh-d.conditional_energy_only_usd_l)<1e-12);assert.equal(d.actual_paid_lcow,null);});
test('AW-G03DS evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
