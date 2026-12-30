import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ch_bakri_hybrid_reciprocal_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M03CH");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.derived.SEC_efficiency_product-2.01)<1e-9);assert.ok(Math.abs(d.derived.conditional_peak_session_L-9.9)<1e-9);assert.ok(d.derived.conditional_W_from_SEC>d.derived.conditional_W_from_efficiency);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
