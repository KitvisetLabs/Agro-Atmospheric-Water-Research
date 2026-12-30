import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bw_tec_recirculation_recovery_scope.json',import.meta.url),'utf8'));
test("paired arithmetic",()=>{const d=read();assert.ok(Math.abs(d.derived.inlet_water_equiv_ml_h-15/.2196)<1e-9);assert.ok(Math.abs(d.derived.power_W-89.25)<1e-9)});
test("different optima",()=>{const d=read();assert.notEqual(d.max_yield_gate_pct,d.max_recovery_gate_pct);assert.ok(d.derived.recovery_delta_pp>6)});
test("not lifetime measured",()=>{const d=read();assert.equal(d.accepted,null);assert.equal(d.actual_long_run,null)});
