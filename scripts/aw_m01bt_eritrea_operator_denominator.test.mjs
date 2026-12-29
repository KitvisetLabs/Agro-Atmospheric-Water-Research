import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bt_eritrea_operator_denominator.json',import.meta.url),'utf8'));
test("two denominator interpretations",()=>{const d=read();assert(d.collector_count*d.area_each_m2===d.derived.total_area);assert(Math.abs(d.derived.collective_equivalent_days/d.derived.per_net_equivalent_days-20)<1e-12)});test("rate twentyfold",()=>{const d=read();assert(Math.abs(d.derived.per_net_rate/d.derived.collective_rate-20)<1e-12)});test("unknown scope",()=>{const d=read();assert(d.actual_rate_scope===null&&d.fog_only===null&&d.accepted===null)});
