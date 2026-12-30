import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04cn_merlet_rank_pvalue_scope.json',import.meta.url),'utf8'));
test('AW-M04CN control 1',()=>{const fact=n=>Array.from({length:n},(_,i)=>i+1).reduce((a,b)=>a*b,1);assert.ok(d.reported_pairs_n.every((n,i)=>Math.abs(2/fact(n)-d.conditional_exact_no_tie_two_sided_min_p[i])<1e-8));});
test('AW-M04CN control 2',()=>{assert.ok(d.conditional_exact_no_tie_two_sided_min_p.every(v=>v>d.reported_p_upper));assert.ok(d.reported_organic_fraction_upper<1);});
test('AW-M04CN control 3',()=>{assert.equal(d.actual_original_test_method,null);assert.equal(d.actual_raw_pairs,null);assert.equal(d.actual_sensor_clearance,null);assert.equal(d.actual_potability,null);assert.equal(d.accepted,null);});
