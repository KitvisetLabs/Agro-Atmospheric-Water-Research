import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02cb_kia_conical_tec_power_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M02CB");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(d.abstract_measured_W>d.highlight_power_upper_W);assert.ok(Math.abs(d.derived.conditional_large_L_kWh-.37549)<.0001);assert.ok(Math.abs(d.derived.conditional_peak_gain-.1875)<1e-12&&Math.abs(d.derived.conditional_day_kWh-1.2144)<1e-12);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
