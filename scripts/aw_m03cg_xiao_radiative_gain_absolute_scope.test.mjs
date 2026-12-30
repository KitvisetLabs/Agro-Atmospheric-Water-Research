import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03cg_xiao_radiative_gain_absolute_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M03CG");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.derived.gain_multiplier[0]-(1+d.annual_gain_pct[0]/100))<1e-12);assert.ok(d.annual_gain_pct[1]>d.annual_gain_pct[0]&&d.derived.synthetic_enhanced_L[1]<d.derived.synthetic_enhanced_L[0]);assert.equal(d.night_window_hours,14);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
