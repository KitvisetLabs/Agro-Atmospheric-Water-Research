import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04be_el_tofo_stage_quality.json',import.meta.url),'utf8'));
test("stage difference",()=>{const d=read();assert(d.storage[1].capacity_L/d.storage[0].capacity_L===12.5);assert(d.storage[0].reported_historical_acceptance!==d.storage[1].reported_historical_acceptance)});test("no proportion from unspecified exceedance",()=>{const d=read();assert(d.first_flush.exceedance_count===null&&d.first_flush.trace_elements_tested===24)});test("current quality remains held",()=>{const d=read();assert(d.current_acceptance===null&&d.first_flush_rejection_L===null&&d.paired_sample_comparability===null)});
