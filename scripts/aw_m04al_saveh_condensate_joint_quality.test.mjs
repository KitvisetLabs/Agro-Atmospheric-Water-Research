import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04al_saveh_condensate_joint_quality.json',import.meta.url),'utf8'));
test('microbial joint conditional',()=>{const d=read();assert(Math.abs(d.hpc_fraction+d.coliform_fraction-d.both_fraction-d.conditional_microbial_union)<1e-12);assert(d.water_sampling_events*d.conditional_microbial_union===10)});test('pH joint bounds conditional',()=>{const d=read(),n=d.water_sampling_events,calc=a=>[n-Math.min(n,10+a*n),n-Math.max(10,a*n)];assert(JSON.stringify(calc(d.body_ph_below))===JSON.stringify(d.conditional_joint_pass_body));assert(JSON.stringify(calc(d.abstract_acidic))===JSON.stringify(d.conditional_joint_pass_abstract))});test('not all endpoints',()=>{const d=read();assert(d.actual_all_pass===null);assert(d.actual_accepted_fraction===null)})
