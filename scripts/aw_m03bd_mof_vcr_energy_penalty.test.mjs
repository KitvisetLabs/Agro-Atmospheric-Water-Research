import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bd_mof_vcr_energy_penalty.json',import.meta.url),'utf8'));
test('energy break even',()=>{const d=read();const r=d.hybrid_kw/d.baseline_kw;assert(Math.abs(r-7/6)<1e-12);assert(d.reported_gain.every(g=>r>1+g));assert(r/(1+d.reported_gain[1])>1.088&&r/(1+d.reported_gain[0])<1.147)});test('scope of interval',()=>{const d=read();assert(d.baseline_sec[0]<d.hybrid_sec[0]);assert(d.hybrid_sec[1]>d.baseline_sec[1]);assert(d.actual_accepted_ratio===null)});test('no complete cost',()=>{const d=read();assert(d.source_capex_usd===2995);assert(d.actual_lcow===null);assert(d.cycle_increment_kwh===.037)})
