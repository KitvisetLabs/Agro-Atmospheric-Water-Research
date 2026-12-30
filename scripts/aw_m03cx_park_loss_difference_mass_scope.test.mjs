import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cx_park_loss_difference_mass_scope.json',import.meta.url),'utf8'));
test('AW-M03CX control 1',()=>{assert.ok(Math.abs(d.uptake-d.released-d.reported_retained)<1e-8);});
test('AW-M03CX control 2',()=>{assert.ok(Math.abs(d.released-d.collected-d.reported_uncollected)<1e-8);assert.equal(d.reported_loss_terms_by_difference,true);});
test('AW-M03CX control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_independent_loss_measure,null);assert.equal(d.actual_long_term_yield,null);});
