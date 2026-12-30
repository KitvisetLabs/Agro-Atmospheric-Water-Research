import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bn_fenton_inhibition_removal_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M04BN");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.synthetic_initial_organic_mg_L[0]*(1-d.reported_organic_removal_approx_pct/100)-d.derived.conditional_organic_residual_mg_L[0])<1e-10);assert.ok(d.derived.conditional_organic_residual_mg_L[1]>d.derived.conditional_organic_residual_mg_L[0]);assert.equal(d.actual_viable_count,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
