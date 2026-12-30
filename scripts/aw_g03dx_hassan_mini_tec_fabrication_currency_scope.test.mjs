import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dx_hassan_mini_tec_fabrication_currency_scope.json',import.meta.url),'utf8'));
test('AW-G03DX source identity',()=>{assert.equal(d.id,'AW-G03DX');assert.equal(d.source,'https://doi.org/10.1088/1755-1315/1238/1/012013');});
test('AW-G03DX arithmetic and adverse',()=>{assert.ok(Math.abs(d.reported_components_rm.reduce((a,b)=>a+b)-d.reported_total_rm)<1e-9);assert.equal(d.reported_total_rm/d.reported_approx_rm_usd,d.conditional_usd_at_4);assert.notEqual(d.conditional_usd_at_4,d.reported_total_usd);assert.equal(d.actual_lcow,null);});
test('AW-G03DX evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
