import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ar_cau10_membrane_scope.json',import.meta.url),'utf8'));
const d=read(),x=d.derived;test("low pressure improvement and span reversal",()=>{assert(x.low_pressure_full_amine_vs_pristine>1.97&&x.low_pressure_full_amine_vs_pristine<1.98);assert(x.pristine_equilibrium_span===417);assert(x.half_equilibrium_span===326);assert(x.full_equilibrium_span===234);assert(x.pristine_equilibrium_span>x.full_equilibrium_span)});test("powder and membrane source scope",()=>{assert(x.body_minus_abstract_high_pressure_cm3_g===36);assert(Math.abs(x.membrane_body_vs_abstract-1.09574468)<1e-8)});test("equilibrium increments not liquid",()=>{assert(d.pressure_range.join(",")==="0.1,0.8");assert(d.unknown.includes("whole collected liquid and energy"));assert(d.unknown.includes("gas-volume reference convention"));assert(d.actual_lcow===null)})
