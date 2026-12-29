import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02v_dew_thermal_metric.json',import.meta.url),'utf8'));
test("conditional material yield and fit ranges",()=>{const d=read();assert(d.field_mm_day.PMMA/d.field_mm_day.aluminum===2);assert(Math.abs(d.TMCR_range[1]/d.TMCR_range[0]-813.4615384615385)<1e-9);assert(d.exclude_oxidized_iron_R2_range[0]>d.full_R2_range[1]);assert(Math.abs(d.exclude_oxidized_iron_R2_range[0]-d.full_R2_range[1]-.13)<1e-9);assert(d.preprint_R2[0]>.8);});test("gross ranking can reverse under hypothetical usable recovery",()=>{const d=read();assert(d.field_mm_day.PMMA*.4<d.field_mm_day.aluminum);assert(d.field_mm_day.PMMA*.5===d.field_mm_day.aluminum);assert(d.actual_raw_fit===null&&d.actual_field_usable_L===null&&d.local===null);});
