import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02at_adpp_li_field_durability.json',import.meta.url),'utf8'));
const d=read(),r=d.reported;test("material release not field recovery",()=>{assert(Math.abs(r.uptake_g_g*r.release_fraction-3.6695)<1e-9);assert(Math.abs(r.field_L_kg_d/(r.uptake_g_g*r.release_fraction)-.4796293773)<1e-8);assert(!d.synthetic.paired_conditions_assumed)});test("different illustrative degradation continuation",()=>{assert(Math.abs(2*r.capacity_retained-1-.84)<1e-9);assert(Math.abs(r.capacity_retained**2-.8464)<1e-9);assert(r.cycles===60);assert(d.unknown.includes("long term lifetime"))});test("voltage cannot identify power or accepted water",()=>{assert(r.voltage_V===.63);assert(d.actual_power_W===null&&d.actual_lcow===null);assert(d.unknown.length===5)})
