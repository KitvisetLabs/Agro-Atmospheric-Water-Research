import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ae_sorbent_duty_kpi.json',import.meta.url),'utf8'));
test('cycle count to calendar only under explicit duty',()=>{const d=read();assert(d.observed_cycles/d.observed_days===2);assert(d.source_daily_cycle_range[0]*365*d.source_life_years===18250);assert(d.source_daily_cycle_range[1]*365*d.source_life_years===365000);assert(d.observed_cycles/5===38.4&&d.observed_cycles/100===1.92);});
test('no cycle severity transfer',()=>{const d=read();assert(d.actual_local_cycle_severity===null&&d.actual_field_life===null&&d.actual_local_L===null&&d.actual_quality===null);assert(d.correction_date==='2026-08-18');});
