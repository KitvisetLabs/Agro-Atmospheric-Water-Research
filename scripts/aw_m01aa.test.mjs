import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01aa_frost_dew_transfer.json',import.meta.url),'utf8'));
test("active night selection and climate mix",()=>{const d=read(),days=(Date.parse(d.period_end)-Date.parse(d.period_start))/86400000+1;assert(days===89);assert(d.active_nights===d.frost_nights+d.dew_nights);assert(Math.abs(d.active_nights/days-61/89)<1e-9);assert(Math.abs(d.dew_nights/d.active_nights-2/61)<1e-9);assert(d.actual_missing_nights_reason===null);});test("conditional economics reverse under dew-only scope",()=>{const d=read(),c=d.synthetic_cost_ratio,g=1+d.reported_cumulative_improvement_pct/100;assert(c/g<1);assert(d.weak_dew_gain_pct_range.every(x=>c/(1+x/100)>1));assert(d.actual_cumulative_L===null&&d.actual_local_L===null);});
