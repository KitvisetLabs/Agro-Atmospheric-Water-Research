import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bm_early_hydrogel_field_scale.json',import.meta.url),'utf8'));
test('single field cycle',()=>{const d=read();assert(d.collected_g/d.dry_sorbent_g===4/7);assert(d.collected_g/d.release_hours===8)});test('conditional linear scaling only',()=>{const d=read();assert(d.conditional_target_g*d.dry_sorbent_g/d.collected_g===d.conditional_required_sorbent_g)});test('daily output not established',()=>{const d=read();assert(d.actual_daily_output===null&&d.actual_accepted_cost===null)});
