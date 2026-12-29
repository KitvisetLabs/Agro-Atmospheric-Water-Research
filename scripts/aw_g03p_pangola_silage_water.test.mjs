import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03p_pangola_silage_water.json',import.meta.url),'utf8'));
test('fresh input and saleable recovery denominator',()=>{const d=read(),s=d.synthetic;assert(Math.abs(d.reported_fresh_THB_year/d.reported_fresh_kg_year-.448689138576779)<1e-10);const base=s.incoming_mass_kg*d.reported_listed_silage_THB_kg;assert(base===125);assert(base/100===1.25);assert(base/80===1.5625);assert((base+2)/100===1.27);assert((base+2)/80===1.5875);});
test('marginal paid water split only if not already included',()=>{const d=read(),w=d.synthetic.extra_paid_water_m3*d.synthetic.water_THB_m3;assert(w===2);assert(w/80>w/100);assert(d.actual_water_cost_in_reported_silage===null&&d.actual_saleable_mass===null&&d.actual_local_L===null&&d.actual_margin===null);});
