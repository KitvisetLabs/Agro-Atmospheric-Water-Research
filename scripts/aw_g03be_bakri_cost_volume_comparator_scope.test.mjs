import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03be_bakri_cost_volume_comparator_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-G03BE");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.derived.discount_pct-d.reported_discount_pct)<1e-10);assert.ok(Math.abs(d.derived.conditional_same_cash_AWG_accepted_NGN_L[1]-2*d.derived.gross_AWG_NGN_L)<1e-10);assert.equal(d.actual_LCOW,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
