import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03bi_xu_microchannel_reciprocal_cost_season_scope.json',import.meta.url),'utf8'));
test('AW-G03BI source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-G03BI calculated boundaries',()=>{assert.ok(Math.abs(d.derived_yuan_per_gross_L-1.351351351)<1e-9);assert.equal(d.derived_same_cost_accepted_yuan_L,2*d.derived_yuan_per_gross_L);assert.equal(d.actual_accepted_LCOW,null);});
test('AW-G03BI no acceptance promotion',()=>{assert.equal(d.accepted,null);});
