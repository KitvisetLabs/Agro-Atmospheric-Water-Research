import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03cf_feng_hybrid_yield_energy_denominator.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M03CF");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(d.derived.hybrid_energy_kWh_day<d.derived.baseline_energy_kWh_day&&d.hybrid_SEC_kWh_kg>d.baseline_SEC_kWh_kg);assert.ok(Math.abs(d.derived.hybrid_energy_kWh_day-d.hybrid_yield_kg_day*d.hybrid_SEC_kWh_kg)<1e-9);assert.ok(Math.abs(d.derived.conditional_day_fraction-.375)<1e-12);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
