import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bk_fotia_capex_heat_scope_sensitivity.json',import.meta.url),'utf8'));
test('AW-G03BK derived scope',()=>{assert.equal(d.conditional_capital_per_gross_L,.02);});
test('AW-G03BK distinct endpoint',()=>{assert.equal(d.conditional_existing_cost_per_accepted_L,.05);});
test('AW-G03BK unresolved endpoint',()=>{assert.equal(d.actual_LCOW,null);assert.equal(d.accepted,null);});
