import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03by_six_day_contiguous_startup_scope.json',import.meta.url),'utf8'));
test('AW-G03BY control 1',()=>{for(const s of ['era5','power']){const r=d.per_day.filter(x=>x.source===s);for(const k of ['joint','post1','post2'])assert.equal(r.reduce((a,x)=>a+x.label[k],0),d.aggregate[s][k]);for(const x of r){assert.equal(x.label.runs.reduce((a,b)=>a+b,0),x.label.joint);assert.equal(x.label.runs.reduce((a,b)=>a+Math.max(0,b-1),0),x.label.post1);assert.equal(x.label.runs.reduce((a,b)=>a+Math.max(0,b-2),0),x.label.post2)}};});
test('AW-G03BY control 2',()=>{assert.ok(Math.abs(d.toy_equal_cost_ratio_post1-25/18)<1e-8);assert.ok(Math.abs(d.toy_equal_cost_ratio_post2-21/15)<1e-8);});
test('AW-G03BY control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_startup_duration,null);assert.equal(d.actual_machine_operation,null);assert.equal(d.actual_accepted_LCOW,null);});
