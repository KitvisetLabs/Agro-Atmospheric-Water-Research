import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04an_morocco_first_flush.json',import.meta.url),'utf8'));
test('nitrate count scoped only to sample set',()=>{const d=read();assert(d.first.filter(v=>v<=d.historicalNitrateLimit).length===1);assert(d.steady.filter(v=>v<=d.historicalNitrateLimit).length===6)});test('equal sample counts do not establish volumes',()=>{const d=read();assert(d.distinctEvents&&d.firstEventCount===d.steadyEventCount);assert(d.acceptedVolume===null&&d.microbiology===null)});test('synthetic volume contrast',()=>{const pass=[1,0,0,0,0,0];const weighted=v=>v.reduce((s,x,i)=>s+x*pass[i],0)/v.reduce((s,x)=>s+x,0);assert(weighted([95,1,1,1,1,1])===.95);assert(weighted([1,19,20,20,20,20])===.01)});
