import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {evaluateAWG} from './aw_m02_lcow.mjs';
import {capexCeiling} from './aw_m02_capex.mjs';
const fixture=JSON.parse(readFileSync(new URL('../models/aw_m02_synthetic_fixtures.json',import.meta.url),'utf8'));
const results=JSON.parse(readFileSync(new URL('../models/aw_m02_capex_synthetic.json',import.meta.url),'utf8'));
for(const row of results.rows)for(const expected of row.targets)test(row.lane+' target '+expected.target_thb_L,()=>{
 const input=fixture.cases.find(c=>c.lane===row.lane).input,r=capexCeiling(input,expected.target_thb_L);
 assert.equal(r.status,expected.status);
 assert.equal(r.capex_ceiling_thb,expected.capex_ceiling_thb);
 if(r.status==='CAPEX_CEILING_MODEL_ONLY')assert.ok(Math.abs(evaluateAWG({...input,installed_capex_thb:r.capex_ceiling_thb}).lcow_thb_per_L-expected.target_thb_L)<1e-9);
});
test('undefined, invalid targets fail closed',()=>{
 assert.equal(capexCeiling(fixture.cases[0].input,null).status,'BLOCKED_TARGET');
 assert.throws(()=>capexCeiling(fixture.cases[0].input,-1));});
