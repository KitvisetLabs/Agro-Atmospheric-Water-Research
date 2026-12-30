import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bj_fotia_preliminary_cost_boundary.json',import.meta.url),'utf8'));
test('AW-G03BJ derived scope',()=>{assert.equal(d.implied_gross_L,d.reported_OPEX_EUR/d.reported_OPEX_EUR_gross_L);});
test('AW-G03BJ distinct endpoint',()=>{assert.equal(d.implied_sorbent_EUR,4480);});
test('AW-G03BJ unresolved endpoint',()=>{assert.equal(d.actual_LCOW,null);assert.equal(d.accepted,null);});
