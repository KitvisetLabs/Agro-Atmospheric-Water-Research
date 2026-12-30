import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bz_tec_desiccant_moisture_recovery.json',import.meta.url),'utf8'));
test("capture vs recovery",()=>{const d=read();assert.equal(d.derived.captured_g_g,d.captured_moisture_g/d.desiccant_g);assert.equal(d.derived.recovered_g_g,d.recovered_liquid_ml/d.desiccant_g);assert.equal(d.derived.conditional_recovery,.225)});
test("balance unknown",()=>{const d=read();assert.equal(d.derived.unreconciled_moisture_g,d.captured_moisture_g-d.recovered_liquid_ml);assert.equal(d.actual_retained_g,null);assert.equal(d.actual_leak_g,null)});
test("scope",()=>{const d=read();assert.equal(d.actual_total_energy,null);assert.equal(d.accepted,null)});
