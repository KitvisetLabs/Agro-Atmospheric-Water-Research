import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02cg_hosenzade_table6_row_correction.json',import.meta.url),'utf8'));
test('AW-M02CG source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M02CG calculated boundaries',()=>{assert.equal(d.prior_assumption_valid,false);assert.equal(d.derived_ratio_SEC[1],6.4);assert.ok(d.row_12.Wh>d.prior_conditional_implied_W);});
test('AW-M02CG no acceptance promotion',()=>{assert.equal(d.accepted,null);});
