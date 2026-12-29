import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bi_fakfak_stratified_collection.json',import.meta.url),'utf8'));
test('strata close source totals',()=>{const d=read();assert(d.cloudy.days+d.clear.days===25);assert(d.reported_nonrain_totals_ml.every((v,i)=>v===d.cloudy.totals_ml[i]+d.clear.totals_ml[i]))});test('within strata mean ordering',()=>{const d=read();assert(d.cloudy.means_ml.every((v,i)=>v>d.clear.means_ml[i]));assert(d.cloudy.means_ml[0]>d.cloudy.means_ml[1]&&d.clear.means_ml[0]>d.clear.means_ml[1])});test('unidentified accepted and causal',()=>{const d=read();assert(d.actual_accepted_l===null&&d.causal_effect===null)});
