import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03bd_braid_accepted_lifecycle_crossover.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-G03BD");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.derived.max_cost_ratio_equal_acceptance-d.braid_ml_30min/d.raschel_ml_30min)<1e-12);assert.ok(d.derived.synthetic_cost_per_accepted_ratio_equal<1&&d.derived.synthetic_cost_per_accepted_ratio_80>1);assert.equal(d.actual_LCOW,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
