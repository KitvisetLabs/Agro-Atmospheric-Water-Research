import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ab_biofabric_fog_vapor.json',import.meta.url),'utf8'));
test("unit conversion and distinct inputs",()=>{const d=read(),v=d.reported_vapor_mg_cm2_h*.01,f=d.reported_fog_g_cm2_h*10;assert(Math.abs(v-.2014)<1e-9&&Math.abs(f-22.6)<1e-9);assert(Math.abs(f/v-112.214498510427)<1e-9);assert(d.reported_average_cooling_C<d.reported_max_cooling_C&&d.simulated_other_sample_cooling_C>d.reported_max_cooling_C);});test("illustrative fog contribution depends on duty not only peak",()=>{const d=read(),v=d.reported_vapor_mg_cm2_h*.01,f=d.reported_fog_g_cm2_h*10,h=x=>x*f+(1-x)*v;assert(h(0)===v);assert(Math.abs(h(.01)-.425386)<1e-9);assert(.01*f/h(.01)>.5);assert(.005*f/h(.005)<.5);assert(d.actual_inlet_fog_mass===null&&d.actual_matched_duration===null&&d.actual_usable_L===null&&d.local===null);});
