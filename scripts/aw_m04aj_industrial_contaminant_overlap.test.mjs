import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04aj_industrial_contaminant_overlap.json',import.meta.url),'utf8'));
test('conditional rounding denominator',()=>{const d=read();const a=Array.from({length:d.total_samples+1},(_,i)=>i).filter(i=>Math.round(100*i/d.total_samples)===d.ammonia_report_percent);assert(a.length===1&&a[0]===51)});test('marginal union limits',()=>{const d=read();const n=[d.nickel_exceeds,d.dcm_exceeds,d.conditional_ammonia_count];assert(Math.max(...n)===d.conditional_any_exceeds[0]);assert(n.reduce((a,b)=>a+b,0)===d.conditional_any_exceeds[1]);assert(d.total_samples-d.conditional_any_exceeds[1]===d.conditional_pass_three[0]);assert(d.total_samples-d.conditional_any_exceeds[0]===d.conditional_pass_three[1])});test('no compliance inference',()=>{const d=read();assert(d.actual_joint_pass===null);assert(d.actual_accepted_fraction===null)})
