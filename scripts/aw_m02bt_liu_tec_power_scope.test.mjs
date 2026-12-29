import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bt_liu_tec_power_scope.json',import.meta.url),'utf8'));
test("power denominator",()=>{const d=read();assert(d.derived.primary_sec===d.primary.W/d.primary.g_h&&d.derived.secondary_sec===d.secondary.W/d.primary.g_h)});test("distinct reported input",()=>{const d=read();assert(Math.abs(d.derived.delta_W-5.9)<1e-12);assert(d.derived.primary_sec>d.derived.secondary_sec)});test("no extrapolation",()=>{const d=read();assert(d.accepted===null&&d.annual===null)});
