import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03da_cattani_coproduct_financial_scope.json',import.meta.url),'utf8'));
test('AW-G03DA source identity',()=>{assert.equal(d.id,'AW-G03DA');assert.equal(d.source,'https://doi.org/10.3390/app13053094');});
test('AW-G03DA arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_multiply-d.printed_recovered_kwh)<.01);assert.ok(d.conditional_divide>d.conditional_multiply);assert.equal(d.conditional_water_only_net,d.water_credit-d.energy_maintenance-d.replacement);});
test('AW-G03DA evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
