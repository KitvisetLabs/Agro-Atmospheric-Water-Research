import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03dd_palomba_sorbent_annual_scope_conflict.json',import.meta.url),'utf8'));
test('AW-M03DD control 1',()=>{assert.ok(Math.abs(d.reported_abstract_year_L_kg/d.reported_highlight_year_L_kg[1]-d.conditional_abstract_over_highlight[0])<1e-8);});
test('AW-M03DD control 2',()=>{assert.equal(d.reported_abstract_year_L_kg/d.reported_highlight_year_L_kg[0],d.conditional_abstract_over_highlight[1]);assert.notDeepEqual(d.reported_uptake_g_g,d.reported_working_capacity_g_g);});
test('AW-M03DD control 3',()=>{assert.equal(d.actual_annual_qualified_water,null);assert.equal(d.actual_complete_cycle,null);assert.equal(d.accepted,null);});
