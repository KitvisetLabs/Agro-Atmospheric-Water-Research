import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03cl_xu_cycle_recovery_denominator_conflict.json',import.meta.url),'utf8'));
test('AW-M03CL source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M03CL calculated boundaries',()=>{assert.ok(d.derived_direct_division_pct.every((x,i)=>x<d.reported_recovery_pct[i]));assert.ok(Math.abs(d.conditional_implied_capture_g[0]/d.captured_g[0]-.813559)<1e-6);assert.equal(d.actual_paired_denominator,null);});
test('AW-M03CL no acceptance promotion',()=>{assert.equal(d.accepted,null);});
