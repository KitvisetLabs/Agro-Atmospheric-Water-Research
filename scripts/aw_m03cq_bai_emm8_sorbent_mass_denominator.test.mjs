import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cq_bai_emm8_sorbent_mass_denominator.json',import.meta.url),'utf8'));
test('AW-M03CQ control 1',()=>{assert.ok(Math.abs(d.reported_electric_productivity_g_g_day*.25-d.conditional_system_productivity_g_g_day[0])<1e-9);});
test('AW-M03CQ control 2',()=>{assert.ok(Math.abs(d.reported_electric_productivity_g_g_day*.75-d.conditional_system_productivity_g_g_day[2])<1e-9);});
test('AW-M03CQ control 3',()=>{assert.equal(d.actual_fraction,null);assert.equal(d.actual_electric_SEC,null);assert.equal(d.accepted,null);});
