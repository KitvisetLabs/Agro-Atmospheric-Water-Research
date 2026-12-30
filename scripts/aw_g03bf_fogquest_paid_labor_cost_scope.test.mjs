import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03bf_fogquest_paid_labor_cost_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-G03BF");assert.ok(d.source.startsWith("https://"));});
test("conditional arithmetic",()=>{const d=read();assert.equal(d.derived.typical_L_m2_day,d.reported_typical_L_day/d.reported_area_m2);assert.ok(Math.abs(d.derived.conditional_upper_plus_paid_labor_half_accept_USD_L-2000/365000)<1e-12);assert.equal(d.actual_LCOW,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
