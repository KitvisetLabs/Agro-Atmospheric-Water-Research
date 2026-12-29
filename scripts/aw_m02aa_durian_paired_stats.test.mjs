import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02aa_durian_paired_stats.json',import.meta.url),'utf8'));
test('sum and paired-difference variance gates',()=>{const d=read(),a=d.fog_SD,b=d.awg_SD_table,c=d.awg_SD_body,t=d.total_SD,diff=(d.awg_L_day-d.fog_L_day)*Math.sqrt(d.days)/d.paired_t;assert(Math.abs(diff-.549006538223677)<1e-10);assert(t<Math.abs(a-b));assert(diff>a+c);assert(Math.abs(t*t+diff*diff-.4239081790123457)<1e-10);assert(2*(a*a+c*c)<t*t+diff*diff);});
test('service and energy denominator distinction',()=>{const d=read();assert(Math.abs(d.fog_L_day+d.awg_L_day-d.total_L_day)<1e-12);assert(Math.abs(d.total_L_day/d.reported_optimal_L_day-.45238095238095233)<1e-10);assert(Math.abs(d.reported_kWh_day/d.total_L_day-.15789473684210525)<1e-10);assert(d.reported_kWh_day/d.awg_L_day===.25);assert(d.reservoir_present_in_comparison&&d.paired_daily_raw===null&&d.actual_quality===null&&d.actual_local_L===null);});
