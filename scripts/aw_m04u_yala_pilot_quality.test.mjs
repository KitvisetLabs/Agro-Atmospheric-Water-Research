import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04u_yala_pilot_quality.json',import.meta.url),'utf8'));
test('only dimensionless ratio and date interval',()=>{const d=read();assert(Math.abs(d.reported_unnamed_ppm[1]/d.reported_unnamed_ppm[0]-19.333333333333332)<1e-10);assert((Date.parse(d.date)-Date.parse(d.reported_install_date))/86400000===3);assert(d.analyte_identity===null&&d.lab_method===null&&d.actual_independent_daily_series===null);});
test('synthetic equal scalar cannot certify quality',()=>{const d=read();assert(d.controls[0].tds===d.controls[1].tds);assert(d.controls[0].microbial!==d.controls[1].microbial);assert(d.controls.every(x=>x.other_qualified_checks===null));assert(d.reported_trial_free&&d.actual_paid_cost===null&&d.actual_use_acceptance===null&&d.actual_local_L===null);});
