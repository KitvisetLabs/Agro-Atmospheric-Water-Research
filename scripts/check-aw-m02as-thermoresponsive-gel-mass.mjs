import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02as_thermoresponsive_gel_mass.json',import.meta.url),'utf8'));
const d=read(),r=d.reported;test("laboratory thermal and release endpoints",()=>{assert(Math.abs(r.surface_C-r.lcst_C-28.2)<1e-8);assert(Math.abs(r.lab_uptake_g_g[0]*r.lab_release_fraction-.4234)<1e-9);assert(Math.abs(r.lab_uptake_g_g[1]*r.lab_release_fraction-1.1826)<1e-9)});test("conditional field dry mass lower bound",()=>{assert(Math.abs(r.field_collected_g/r.field_uptake_g_g-1.108108108)<1e-8);assert(Math.abs(r.field_collected_g/(r.field_uptake_g_g*r.lab_release_fraction)-1.517956312)<1e-7);assert(r.field_collected_g/(r.field_uptake_g_g*r.lab_release_fraction*.8)>1.89);assert(!d.synthetic.lab_release_applies_to_field)});test("stage and evidence limitations",()=>{assert(r.lab_cycles===10);assert(d.actual_lcow===null);assert(d.unknown.length===5)})
