import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bt_heydari_salvage_factor_scope.json',import.meta.url),'utf8'));
test('AW-G03BT control 1',()=>{assert.ok(d.T5_salvage.every((x,i)=>Math.abs(x/10-d.T6_salvage[i])<1e-8));});
test('AW-G03BT control 2',()=>{assert.ok(d.conditional_T5_ASV.every((x,i)=>Math.abs(x/10-d.conditional_T6_ASV[i])<1e-8));assert.ok(d.conditional_T6_ASV.every((x,i)=>Math.abs(x-d.ASV[i])<.01));});
test('AW-G03BT control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_salvage_basis,null);assert.equal(d.actual_accepted_LCOW,null);});
