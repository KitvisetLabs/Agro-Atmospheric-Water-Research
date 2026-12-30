import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03dh_zheng_pe_cycle_projection_scope.json',import.meta.url),'utf8'));
test('AW-M03DH control 1',()=>{assert.equal(d.reported_sorption_minutes+d.reported_regeneration_minutes,d.conditional_protocol_minutes);assert.equal(1440/d.conditional_protocol_minutes,d.conditional_cycles_24h);});
test('AW-M03DH control 2',()=>{assert.ok(Math.abs(d.reported_working_capacity_g_g*d.conditional_cycles_24h-d.conditional_working_g_g_day)<1e-8);assert.ok(Math.abs(.3*d.conditional_cycles_24h-d.conditional_projection_conservative_same_protocol)<1e-8);assert.ok(d.reported_projection_cycles_per_day>d.conditional_cycles_24h);});
test('AW-M03DH control 3',()=>{assert.equal(d.actual_device_duty,null);assert.equal(d.actual_qualified_water,null);assert.equal(d.actual_full_material_cost,null);assert.equal(d.accepted,null);});
