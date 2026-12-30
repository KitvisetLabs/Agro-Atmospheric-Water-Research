import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01ci_montecinos_threshold_not_sufficient.json',import.meta.url),'utf8'));
test('AW-M01CI derived scope',()=>{assert.ok(d.long_zero_counterexamples.every(x=>x.min>30&&x.DPD<=d.documented_conditions.DPD_max_C&&x.LWC>=d.documented_conditions.LWC_min_g_m3&&x.eta===0));});
test('AW-M01CI distinct endpoint',()=>{assert.equal(d.sufficient,false);});
test('AW-M01CI unresolved endpoint',()=>{assert.equal(d.actual_local_yield,null);assert.equal(d.accepted,null);});
