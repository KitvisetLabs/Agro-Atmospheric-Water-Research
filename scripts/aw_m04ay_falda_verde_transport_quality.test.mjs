import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ay_falda_verde_transport_quality.json',import.meta.url),'utf8'));
test("independent endpoints",()=>{const d=read();assert(d.reported.bottom.acidity==="decreased"&&d.reported.bottom.copper==="decreased"&&d.reported.bottom.arsenic==="above_drinking_standard")});test("toy aggregate improvement is insufficient",()=>{const d=read(),s=x=>x.reduce((a,b)=>a+b,0);assert(s(d.toy.bottom)<s(d.toy.top)&&d.toy.bottom.some((x,i)=>x>d.toy.threshold[i]))});test("absent numerical water eligibility stays absent",()=>{const d=read();assert(d.actual_numeric_concentrations===null&&d.actual_irrigation_acceptance===null)});
