import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bo_merlet_diesel_stress_endpoint_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M04BO");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.equal(d.derived.EU_parameter_count,d.reported_EU_exceedances.length);assert.ok(Math.abs(d.derived.conditional_activity_ratio_vs_pH7-10**(7-d.reported_low_pH))<1e-9);assert.equal(d.microbial_assessed,false);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
