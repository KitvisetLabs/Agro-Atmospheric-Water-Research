import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bb_rmutr_hvac_cop_eer_rounding.json',import.meta.url),'utf8'));
const interval=(r,h)=>[100*((r.after-h)/(r.before+h)-1),100*((r.after+h)/(r.before-h)-1)];test('COP possible rounding',()=>{const d=read(),[lo,hi]=interval(d.cop,d.round_half);assert(lo<d.cop.claimed_pct&&d.cop.claimed_pct<hi)});test('EER mismatch',()=>{const d=read(),[lo,hi]=interval(d.eer,d.round_half);assert(lo>10.19&&hi<10.43);assert(d.eer.claimed_pct>hi+.25)});test('source scope',()=>{const d=read();assert(d.actual_kg_water===null);assert(d.actual_paid_saving===null)})
