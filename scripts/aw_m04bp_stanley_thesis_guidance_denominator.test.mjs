import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bp_stanley_thesis_guidance_denominator.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M04BP");assert.ok(d.source.startsWith("https://"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.derived.range_factor-11.5)<1e-12&&Math.abs(d.derived.barium_mean_to_EPA_MCL-.08)<1e-12);assert.ok(d.reported_barium_mean_mg_L<d.EPA_barium_MCL_mg_L);assert.equal(d.actual_exceedance_count,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
