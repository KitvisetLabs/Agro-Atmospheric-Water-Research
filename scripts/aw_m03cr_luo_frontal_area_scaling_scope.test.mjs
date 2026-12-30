import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cr_luo_frontal_area_scaling_scope.json',import.meta.url),'utf8'));
test('AW-M03CR control 1',()=>{assert.ok(Math.abs(d.effective_each_m2*2-d.effective_total_m2)<1e-10);});
test('AW-M03CR control 2',()=>{assert.ok(Math.abs(d.conditional_g_h_array-916.6666666667)<1e-6);});
test('AW-M03CR control 3',()=>{assert.equal(d.actual_array_output,null);assert.equal(d.actual_site_area,null);assert.equal(d.accepted,null);});
