import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03h_robust_mass_cost.json',import.meta.url),'utf8'));
function solve(coeff,demand,objective){
 if(!Array.isArray(coeff)||!coeff.length||!Array.isArray(demand)||demand.length!==coeff.length||!Array.isArray(objective)||objective.length!==2||objective.some(x=>!Number.isFinite(x)||x<=0)||coeff.some(r=>!Array.isArray(r)||r.length!==2||r.some(x=>!Number.isFinite(x)||x<0))||demand.some(x=>!Number.isFinite(x)||x<0))return null;
 const lines=coeff.map((r,i)=>[r[0],r[1],demand[i]]).concat([[1,0,0],[0,1,0]]);
 const candidates=[];
 for(let i=0;i<lines.length;i++)for(let k=i+1;k<lines.length;k++){
  const [a,b,q]=lines[i],[c,d,p]=lines[k],det=a*d-b*c;
  if(Math.abs(det)<1e-12)continue;
  const x=(q*d-b*p)/det,y=(a*p-q*c)/det;
  if(x>=-1e-9&&y>=-1e-9&&coeff.every((r,t)=>r[0]*x+r[1]*y>=demand[t]-1e-9))candidates.push({mass:[Math.max(0,x),Math.max(0,y)],value:objective[0]*x+objective[1]*y});
 }
 candidates.sort((a,b)=>a.value-b.value);return candidates[0]??null;
}
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
test('fictional two-material exact vertex controls and cost reversal',()=>{
 const x=read();for(const c of x.synthetic_cases){const ans=solve(c.coeff,c.demand,c.objective);if(c.expect===null){assert(ans===null);continue;}near(ans.mass[0],c.expect[0]);near(ans.mass[1],c.expect[1]);near(ans.value,c.value);}
 const mix=solve([[2,.5],[.5,2]],[1,1],[1,1]); const cost=solve([[2,.5],[.5,2]],[1,1],[1,10]);
 near(mix.mass[0]+10*mix.mass[1],4.4);assert(cost.value<4.4&&cost.mass[0]+cost.mass[1]>mix.value);
 assert(solve([[1,1]],[1],[1,0])===null);
 assert(solve([[1,1]],[null],[1,1])===null);
 assert(x.actual_local_measured_delivery_matrix===null&&x.actual_local_LCOW===null&&x.actual_mof_price===null);
});
