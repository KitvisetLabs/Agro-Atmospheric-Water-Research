import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03bc_al_baha_cost_fog_duty_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-G03BC");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.derived.conditional_fixed_cost_multiplier-d.campaign_days/d.fog_days)<1e-10);assert.ok(Math.abs(d.derived.synthetic_same_cost_basis_USD_L[1]-.1*49/6)<1e-10);assert.equal(d.actual_LCOW,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
