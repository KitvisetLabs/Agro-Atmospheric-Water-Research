import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03by_nchh_rate_capacity_scope.json',import.meta.url),'utf8'));
test("capacity rate not proportional",()=>{const d=read();assert(d.derived.capacity_ratio>4&&d.derived.rate_ratio<1)});test("conditional equivalent only",()=>{const d=read();assert(Math.abs(d.derived.conditional_equivalents-1.33/.94)<1e-12&&d.actual_cycles===null)});test("unknown accepted",()=>{const d=read();assert(d.accepted===null&&d.lcow===null)});
