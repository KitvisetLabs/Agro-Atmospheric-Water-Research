import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03cc_deep_eutectic_working_capacity.json',import.meta.url),'utf8'));
test("candidate capacities",()=>{const d=read();assert.ok(Math.abs(d.uptake_g_g*d.release_fraction_range[0]-d.derived.working_capacity[0])<1e-10);assert.ok(Math.abs(d.PEG_uptake*d.PEG_release_fraction-d.derived.PEG_working_capacity)<1e-10)});
test("fraction rank not capacity rank",()=>{const d=read();assert.ok(d.PEG_release_fraction>d.release_fraction_range[1]&&d.derived.PEG_working_capacity<d.derived.working_capacity[0])});
test("not safe delivery",()=>{const d=read();assert.equal(d.actual_liquid_collection_g_g,null);assert.equal(d.actual_cycle_energy,null);assert.equal(d.accepted,null)});
