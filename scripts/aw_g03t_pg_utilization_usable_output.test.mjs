import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03t_pg_utilization_usable_output.json',import.meta.url),'utf8'));
test('exact-source other-species cost comparison threshold shifts with acceptance',()=>{const d=read(),a=d.ruzi,r=d.r;const cap=a.reusable_cost_per_use_THB*a.estimated_uses,b=a.single_cost_THB/a.single_kg_dm; a.usable_fraction_synthetic.forEach((q,i)=>{const k=Math.ceil(cap/(a.kg_dm*q*b));assert(k===r.minimal_integer_uses[i]);assert(cap/(k*a.kg_dm*q)<=b&&cap/((k-1)*a.kg_dm*q)>b)});assert(a.species==='ruzi not Pangola'&&a.quality.includes('low'));});
test('dew accepted output changes rank without transferring physical rates',()=>{const d=read(),f=d.dew,q=d.r.break_even_wiped_fraction;assert(Math.abs(q*f.wiped_mm-f.unwiped_best_mm)<1e-10);assert(.75*f.wiped_mm<f.unwiped_best_mm&&.8*f.wiped_mm>f.unwiped_best_mm);assert(Object.values(d.gates).every(x=>!x));});
