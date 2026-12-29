import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01av_tec_airflow_row_scope.json',import.meta.url),'utf8'));
test('row identity',()=>{const d=read();assert(d.rows.find(r=>r.yield_ml_h===15).sec===6.41);assert(d.rows.find(r=>r.sec===5.95).yield_ml_h===13);assert(d.rows.find(r=>r.wrr_pct===28.90).yield_ml_h===7.3)});test('recompute ratios',()=>{const d=read();for(const r of d.rows){assert(Math.abs(100*r.yield_ml_h/r.inlet_ml_h-r.wrr_pct)<.02);assert(Math.abs(1/r.swy-r.sec)<.015)}});test('no invented accepted yield',()=>{const d=read();assert(!d.rows.some(r=>r.yield_ml_h===d.abstract.yield_ml_h&&r.sec===d.abstract.sec&&r.wrr_pct===d.abstract.wrr_pct));assert(d.actual_accepted_fraction===null)})
