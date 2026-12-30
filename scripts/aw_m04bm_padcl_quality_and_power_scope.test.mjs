import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bm_padcl_quality_and_power_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M04BM");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.derived.conditional_release_g_g[0]-d.uptake_g_g[0]*d.release_fraction)<1e-10);assert.ok(Math.abs(d.derived.synthetic_energy_Wh_m2_24h/d.derived.synthetic_energy_Wh_m2_30min-48)<1e-10);assert.equal(d.actual_quality_table,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
