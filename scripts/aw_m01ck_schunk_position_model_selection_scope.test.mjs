import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01ck_schunk_position_model_selection_scope.json',import.meta.url),'utf8'));
test('AW-M01CK control 1',()=>{assert.ok(Math.abs(d.event_AIC[0]-d.event_AIC[1]-d.conditional_delta_AIC[0])<1e-8);});
test('AW-M01CK control 2',()=>{assert.ok(Math.abs(d.day_BIC[0]-d.day_BIC[1]-d.conditional_delta_BIC[1])<1e-8);});
test('AW-M01CK control 3',()=>{assert.equal(d.actual_universal_independence,null);assert.equal(d.accepted,null);});
