import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bj_atok_mesh_downtime.json',import.meta.url),'utf8'));
test('same nominal area actual gross',()=>{const d=read();assert(d.area_m2_each===1&&d.visible_days===17);assert(d.reported_terminal_l[0]>d.reported_terminal_l[1])});test('visible increments versus report',()=>{const d=read();assert(d.derived_sum_visible_increment_l.every((v,i)=>Math.abs(v-d.reported_terminal_l[i])<.002));assert(Math.abs(d.conditional_terminal_over_visible_days[0]-d.reported_mean_l_m2_day[0])>0.00001)});test('unknown operational and acceptance',()=>{const d=read();assert(d.actual_operating_days===null&&d.actual_full_period_fog_only===null&&d.actual_accepted_l===null)});
