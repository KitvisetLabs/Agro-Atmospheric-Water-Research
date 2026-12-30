import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02db_espino_weighted_campaign_scope.json',import.meta.url),'utf8'));
test('AW-M02DB control 1',()=>{assert.equal(d.reported_n.reduce((s,x,i)=>s+x*d.reported_nominal_hours[i],0),d.conditional_nominal_total_h);});
test('AW-M02DB control 2',()=>{const v=x=>d.reported_n.reduce((s,n,i)=>s+n*d.reported_nominal_hours[i]*x[i],0);assert.ok(Math.abs(v(d.reported_C_mean_mL_h)-d.conditional_C_nominal_mL)<1e-8);assert.ok(Math.abs(v(d.reported_TEC_mean_mL_h)-d.conditional_TEC_nominal_mL)<1e-8);assert.ok(d.reported_TEC_SEC.every((v,i)=>Math.abs(v/d.reported_C_SEC[i]-d.conditional_sec_ratio[i])<1e-8));});
test('AW-M02DB control 3',()=>{assert.equal(d.actual_total_volume,null);assert.equal(d.actual_pooled_SEC,null);assert.equal(d.actual_accepted_output,null);assert.equal(d.accepted,null);});
