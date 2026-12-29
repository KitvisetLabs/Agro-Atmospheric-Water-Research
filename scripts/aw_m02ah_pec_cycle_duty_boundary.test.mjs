import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ah_pec_cycle_duty_boundary.json',import.meta.url),'utf8'));
test('cycle and duty factor separate laboratory and field totals',()=>{const d=read(),l=d.lab,f=d.field,r=d.derived;assert(Math.abs((f.reported_L_kg[0]/f.cycles)/(l.total_L_kg/l.cycles)-r.cycle_factor)<1e-10);assert(Math.abs(f.cycles/l.cycles-r.duty_factor)<1e-10);assert(Math.abs(r.cycle_factor*r.duty_factor-r.daily_factor)<1e-10);assert(Math.abs(l.uptake_approx_g_g_cycle*l.cycles-r.lab_uptake_nominal)<1e-10);assert(l.total_L_kg>r.lab_uptake_nominal);});
test('bottle source and replicate date/role uncertainties',()=>{const d=read(),f=d.field,r=d.derived;assert(Math.abs(f.bottle_mL/f.sorbent_g_methods-r.bottle_L_kg)<1e-10);assert(Math.abs(f.reported_L_kg.reduce((a,b)=>a+b,0)/3-r.replicate_mean_L_kg)<1e-9);assert(f.body_date!==f.caption_date&&f.sorbent_g_methods!==f.sorbent_g_caption);assert(Object.values(d.gates).every(x=>!x));});
