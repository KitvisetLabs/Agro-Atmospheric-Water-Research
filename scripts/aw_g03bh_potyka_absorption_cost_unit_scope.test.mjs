import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03bh_potyka_absorption_cost_unit_scope.json',import.meta.url),'utf8'));
test('AW-G03BH source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-G03BH calculated boundaries',()=>{assert.ok(Math.abs(d.derived_cost_USD_L_range[0]*1000-19.14)<1e-10);assert.ok(d.hypothetical_same_cost_acceptance_ratio/.8>1);assert.equal(d.actual_accepted_LCOW,null);});
test('AW-G03BH no acceptance promotion',()=>{assert.equal(d.accepted,null);});
