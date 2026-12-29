import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ao_frost_melt_drainage.json',import.meta.url),'utf8'));
const d=read(),r=d.reported;const e=1000/r.g_per_kwh,base=e*r.approx_comparison_factor;test("invert reported specific yield",()=>{assert(Math.abs(e-1.377638176)<1e-7);assert(base>6.88&&base<6.90);assert(d.synthetic.factor_exact_for_illustration)});test("full boundary allowance under exact factor assumption",()=>{assert((e+4)<base);assert((e+6)>base);assert(base-e>5.51&&base-e<5.52)});test("transport times not a cycle",()=>{assert(r.cone_transport_s+r.surface_guidance_s===4.75);assert(r.combined_collection_s===5);assert(d.unknown.includes("full cycle time"))});test("fusion heat is not electrical demand",()=>{assert(Math.abs(d.synthetic.fusion_heat_kj_per_kg/3600-.0926388889)<1e-9);assert(d.actual_lcow===null);assert(d.unknown.length===5)})
