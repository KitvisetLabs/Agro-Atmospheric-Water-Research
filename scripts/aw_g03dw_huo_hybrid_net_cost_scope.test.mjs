import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dw_huo_hybrid_net_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03DW source identity',()=>{assert.equal(d.id,'AW-G03DW');assert.equal(d.source,'https://doi.org/10.3390/en19020468');});
test('AW-G03DW arithmetic and adverse',()=>{assert.ok(d.conditional_net_allocated_kwh_l>d.conditional_total_kwh_l);assert.ok(Math.abs(d.conditional_net_allocated_kwh_l*d.synthetic_tariff_usd_kwh-d.conditional_net_electricity_usd_l)<1e-12);assert.equal(d.actual_lcow,null);});
test('AW-G03DW evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
