import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04t_storage_chronology.json',import.meta.url),'utf8'));
function simulate(seq,d,cap,start){let stock=start,served=0,short=0,spill=0;for(const p of seq){let x=stock+p,s=Math.min(d,x);served+=s;short+=d-s;spill+=Math.max(0,x-s-cap);stock=Math.min(cap,x-s);}return {served,short,spill,stock};}
test('exhaustive distinct production orders',()=>{const d=read(),generated=[];for(let m=0;m<16;m++){if(m.toString(2).replaceAll('0','').length!==2)continue;const seq=[0,1,2,3].map(i=>(m>>i&1)?20:0);generated.push({seq,...simulate(seq,10,10,0)});}assert(JSON.stringify(generated)===JSON.stringify(d.cases));assert(Math.min(...generated.map(x=>x.served))===20);assert(Math.max(...generated.map(x=>x.served))===40);for(const c of generated)assert(c.served+c.spill+c.stock===40&&c.served+c.short===40);});
test('no storage, higher capacity and empty-first controls',()=>{const d=read();for(const c of d.cases){assert(simulate(c.seq,10,0,0).served===20);assert(simulate(c.seq,10,20,0).served>=c.served);}assert(simulate([0,0,20,20],10,100,0).served===20);assert(d.actual_local_L===null&&d.actual_storage_quality===null&&d.actual_storage_cost===null);});
