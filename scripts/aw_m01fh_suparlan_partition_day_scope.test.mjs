import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fh_suparlan_partition_day_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.35508/ljtmu.v10i02.13275");});
test('source arithmetic and negative controls',()=>{near(d.ml[0]/d.window_h,d.hourly_mean_ml[0]);near(d.ml[1]/d.window_h,d.hourly_mean_ml[1]);near(d.ml[0]/d.ml[1]-1,d.yield_gain);near(d.COP_reported[0]/d.COP_reported[1],d.COP_ratio);assert.equal(d.actual_wall_kWh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
