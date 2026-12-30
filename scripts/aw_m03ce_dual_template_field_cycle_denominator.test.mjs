import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ce_dual_template_field_cycle_denominator.json',import.meta.url),'utf8'));
test("time bookkeeping",()=>{const d=read();assert.equal(d.derived.accounted_h,d.elapsed_h);assert.equal(d.elapsed_h,23)});
test("early cycle dominates",()=>{const d=read();assert.ok(Math.abs(d.initial_release_g_g+d.later_cycles*d.derived.later_average_increment_g_g-d.published_accumulated_g_g)<1e-9);assert.ok(d.derived.initial_fraction_of_total>.75)});
test("input origin and unknowns",()=>{const d=read();assert.equal(d.lab_fog_input,"tap-water humidifier");assert.equal(d.actual_net_drained_liquid,null);assert.equal(d.actual_total_electricity,null);assert.equal(d.accepted,null)});
