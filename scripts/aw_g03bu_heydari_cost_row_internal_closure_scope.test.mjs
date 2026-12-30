import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bu_heydari_cost_row_internal_closure_scope.json',import.meta.url),'utf8'));
test('AW-G03BU control 1',()=>{assert.ok(d.UAC.every((x,i)=>Math.abs(d.FAC[i]+d.AMC[i]-d.ASV[i]-x)<1e-8));});
test('AW-G03BU control 2',()=>{assert.ok(d.conditional_CPL.every((x,i)=>Math.abs(x-d.UAC[i]/d.annual_L)<1e-8&&Math.abs(x-d.reported_CPL[i])<.0001));});
test('AW-G03BU control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_cost_basis,null);assert.equal(d.actual_accepted_LCOW,null);});
