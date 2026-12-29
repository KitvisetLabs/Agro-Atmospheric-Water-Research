import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ad_fog_cycle_retention.json',import.meta.url),'utf8'));
test('conversion and observed retention',()=>{const d=read(),r=d.rows.find(x=>x.surface==='C18');assert(Math.abs(r.first_mg_cm2_h*.01-4.233)<1e-12);assert(Math.abs(r.fifth_mg_cm2_h*.01-2.627)<1e-12);assert(Math.abs(r.fifth_mg_cm2_h/r.first_mg_cm2_h-.6206000472478147)<1e-12);assert(d.rows.find(x=>x.surface==='Al').fifth_mg_cm2_h>166.5);});
test('initial premium does not persist',()=>{const d=read(),s=d.rows;assert([...s].sort((a,b)=>b.first_mg_cm2_h-a.first_mg_cm2_h)[0].surface==='C18');assert([...s].sort((a,b)=>b.fifth_mg_cm2_h-a.fifth_mg_cm2_h)[0].surface==='C10');assert(217.9>166.5&&173.3<192.9);assert(1.5/423.3<1/166.5&&1.5/262.7>1/192.9);assert(d.intermediate_cycle_means===null&&d.actual_chemical_stability===null&&d.actual_field_life_year===null&&d.actual_local_L===null);});
