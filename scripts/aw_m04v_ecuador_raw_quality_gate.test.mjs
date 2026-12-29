import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04v_ecuador_raw_quality_gate.json',import.meta.url),'utf8'));
test('distinct printed comparison endpoints',()=>{const d=read(),s=d.sample;assert(s.color_PtCo>d.printed_finished_color_max&&s.color_PtCo<d.printed_source_color_max);assert(s.pH<d.printed_source_pH[0]);assert(s.fecal_NMP>0&&s.fecal_NMP<d.printed_source_fecal_max);assert(s.COD_upper_exclusive_mg_L>d.printed_source_COD_max_exclusive);assert(5<s.COD_upper_exclusive_mg_L&&5>d.printed_source_COD_max_exclusive);});
test('unit and post-treatment evidence gate',()=>{const d=read();assert(d.conductivity_comparator_unit==='mg/L');assert(d.actual_post_treatment_water===null&&d.actual_quality_acceptance===null&&d.actual_local_L===null);});
