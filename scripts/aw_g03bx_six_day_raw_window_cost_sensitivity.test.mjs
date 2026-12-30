import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bx_six_day_raw_window_cost_sensitivity.json',import.meta.url),'utf8'));
test('AW-G03BX control 1',()=>{assert.ok(Math.abs(d.observed_joint_labels[0]/d.observed_joint_labels[1]-d.conditional_raw_window_cost_ratio)<1e-8);});
test('AW-G03BX control 2',()=>{assert.ok(Math.abs(d.conditional_raw_window_cost_ratio*d.conditional_model_B_to_A_window_share-1)<1e-8);assert.ok(d.observed_joint_labels.every(x=>x<d.observed_label_slots_each));});
test('AW-G03BX control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_paid_cost,null);assert.equal(d.actual_machine_operating_hours,null);assert.equal(d.actual_accepted_LCOW,null);});
