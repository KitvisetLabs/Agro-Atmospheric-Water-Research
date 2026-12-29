import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ai_dual_utility_accepted_cost.json',import.meta.url),'utf8'));
test('bounded display rounding',()=>{const d=read();assert(d.rounding_pooled_sec[0]<d.scenarios[0].sec&&d.scenarios[0].sec<d.rounding_pooled_sec[1])});test('quality scenarios',()=>{const d=read();for(const s of d.scenarios){const v=s.q.reduce((sum,q,i)=>sum+q*d.volumes_l[i],0);assert(v?Math.abs(s.sec-d.implied_total_energy_kwh/v)<1e-12:s.sec===null)}assert(d.scenarios[1].sec>d.scenarios[2].sec)});test('credit cannot be assumed',()=>{const d=read();assert(d.measured_avoided_kwh===null&&d.actual_lcow===null&&d.actual_acceptance===null)});
