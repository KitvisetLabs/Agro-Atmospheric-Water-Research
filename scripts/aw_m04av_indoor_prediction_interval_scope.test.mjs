import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04av_indoor_prediction_interval_scope.json',import.meta.url),'utf8'));
test('observed office coverage',()=>{const d=read();assert(d.inside_interval_count/d.office_validation_count===d.observed_inside_fraction)});test('toy independent nominal coverage',()=>{const d=read();assert(Math.abs(1-d.nominal_prediction_coverage**10-10*(1-d.nominal_prediction_coverage)*d.nominal_prediction_coverage**9-d.toy_prob_at_least_two_outside)<1e-12);assert(d.toy_prob_at_least_two_outside>.08&&d.toy_prob_at_least_two_outside<.09)});test('no generalized safety or independence',()=>{const d=read();assert(d.actual_iid===null&&d.actual_accepted_fraction===null&&d.actual_general_coverage===null)});
