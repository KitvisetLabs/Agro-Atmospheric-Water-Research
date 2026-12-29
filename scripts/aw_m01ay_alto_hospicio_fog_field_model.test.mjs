import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ay_alto_hospicio_fog_field_model.json',import.meta.url),'utf8'));
test('time scope',()=>{const d=read();assert(Math.abs(d.high_sr_month_peak_l_m2/d.high_sr_peak_month_days-1/12)<1e-12);assert(d.high_sr_peak_10min_l_m2*6>.839);assert(d.model_peak_daily>d.model_annual_range[1])});test('actual versus model',()=>{const d=read();assert(d.model_year<d.field_years[0]);assert(d.low_sr_zero);assert(d.actual_candidate_yield===null)});test('conditional comparison',()=>{const d=read();assert(d.model_annual_range[0]>d.high_sr_month_peak_l_m2/d.high_sr_peak_month_days);assert(d.actual_candidate_yield===null)})
