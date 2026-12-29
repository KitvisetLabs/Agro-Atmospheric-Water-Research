import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03aj_membrane_seasonal_weighting.json',import.meta.url),'utf8'));
test('synthetic endpoint pairing uses total cost divided by total liters',()=>{const d=read(),p=d.synthetic.pairs,r=d.result;const cost=p.reduce((sum,x)=>sum+x.L*x.p,0),vol=p.reduce((sum,x)=>sum+x.L,0);assert(cost===1310&&vol===22000);assert(Math.abs(cost/vol-r.pooled_USD_L)<1e-10);assert(Math.abs((p[0].p+p[1].p)/2-r.unweighted_USD_L)<1e-10);assert(Math.abs(cost/(vol*d.synthetic.quality_recovery)-r.pooled_80pct_USD_L)<1e-10);assert(r.pooled_USD_L<r.unweighted_USD_L);});
test('seasonal extremes and admission boundary',()=>{const d=read();assert(Math.abs(d.model.cost_USD_L_range[1]/d.model.cost_USD_L_range[0]-d.result.worst_best_ratio)<1e-8);assert(d.model.replace_years_assumption===5&&d.synthetic.not_paired_source_observations);assert(Object.values(d.gates).every(x=>!x));});
