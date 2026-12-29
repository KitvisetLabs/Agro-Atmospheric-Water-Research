import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01am_hierarchical_film_event_duty.json',import.meta.url),'utf8'));
test('active event and full calendar rate distinct',()=>{const {facts:f,derived:d}=read();assert(Math.abs(d.calendar_average_g_m2_h-358/24)<1e-12);assert(d.illustrated_event_average_g_m2_h>51);assert(d.wrong_all_day_extrapolation_g_m2>3*f.outdoor_net_g_m2_24h);assert(d.indoor_combined_g_m2_h===3688);assert(d.indoor_combined_to_sum>3.9)});
test('lab conditions and cessation prevent promotion',()=>{const {facts:f,gates:g}=read();assert(f.illustrated_active_h<f.total_h&&f.indoor_mist_generator&&f.indoor_cooling_assisted&&f.field_evaporated_unknown);assert(Object.values(g).every(v=>!v))});
