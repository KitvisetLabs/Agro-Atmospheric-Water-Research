import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cl_park_prehumidity_release_time_scope.json',import.meta.url),'utf8'));
test('AW-M02CL control 1',()=>{assert.ok(Math.abs(d.inventory_range_ratio-2.5/.63)<1e-9);});
test('AW-M02CL control 2',()=>{assert.ok(d.time_range_ratio<1.2&&d.inventory_range_ratio>3.9);});
test('AW-M02CL control 3',()=>{assert.equal(d.actual_condensate,null);assert.equal(d.accepted,null);});
