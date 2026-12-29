import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04af_satun_island_deployment_gate.json',import.meta.url),'utf8'));
const d=read();const ready=x=>d.synthetic_gates.every(k=>x[k]===true);test("separate reported schools and no measured availability",()=>{assert(d.reported_units===2&&d.sites.length===2&&d.sites[0]!==d.sites[1]);assert(d.trial_reported_free&&d.electricity_shortage_reported);assert(Object.values(d.actual).every(x=>x===null))});test("site gate combinations fail closed",()=>{let n=0;for(let m=0;m<64;m++){const x=Object.fromEntries(d.synthetic_gates.map((k,i)=>[k,Boolean(m&(1<<i))]));if(ready(x))n++}assert(n===1);assert(!ready({installed:true,metered_output:null}))});test("no transfer of other deployment values",()=>{assert(d.other_notice!==d.source.url);assert(d.actual.metered_L_per_day===null);assert(d.actual.lifetime_cost===null)})
