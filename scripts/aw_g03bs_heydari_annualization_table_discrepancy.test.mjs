import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bs_heydari_annualization_table_discrepancy.json',import.meta.url),'utf8'));
test('AW-G03BS control 1',()=>{assert.ok(Math.abs(d.conditional_product_USD_y[0]-555.456)<1e-8);});
test('AW-G03BS control 2',()=>{assert.ok(d.conditional_product_to_FAC.every(x=>x>9.9&&x<10.1));assert.ok(d.reported_refrigeration_cost_salvage[1]>d.reported_refrigeration_cost_salvage[0]);});
test('AW-G03BS control 3',()=>{assert.equal(d.actual_confirmed_cost_scope,null);assert.equal(d.actual_accepted_LCOW,null);assert.equal(d.accepted,null);});
