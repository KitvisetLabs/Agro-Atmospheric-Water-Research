import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bb_jeddah_abstract_results_quality.json',import.meta.url),'utf8'));
test("reported COD conflict",()=>{const d=read();assert(d.reported.abstract_all_within&&d.reported.window_cod_mg_l>d.reported.authors_drinking_comparison&&d.derived.cod_ratio>1)});test("samples versus isolates not identical",()=>{const d=read();assert(d.reported.abstract_three_window_samples&&d.reported.result_ac_isolates===9&&d.reported.result_other_isolates===2)});test("annual extrapolation and hold",()=>{const d=read();assert(d.reported.extrap_hours/d.reported.measurement_hours===3&&d.actual_full_day_measurement===null&&d.actual_accepted===null)});
