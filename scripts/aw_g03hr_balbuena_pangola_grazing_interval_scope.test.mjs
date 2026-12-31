import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hr_balbuena_pangola_grazing_interval_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://static1.squarespace.com/static/5bb88ab5aadd347e10f9c704/t/5bcf0eb871c10b8fc62b8833/1540296387206/CFCS_1970_Vol.%2B8%2BSanto%2BDomingo%2C%2BDominican%2BRepublic.pdf#page=37");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.dm_metric_t_ha[1]/d.dm_metric_t_ha[0]-1,d.relative_gain);for(const [i,r] of [d.intervals_a_days,d.intervals_b_days].entries()){assert.equal(r.reduce((a,b)=>a+b,0),d.interval_sums[i]);near(d.interval_sums[i]/r.length,d.mean_interval_days[i]);assert.ok(d.interval_sums[i]<d.study_days);}near(d.mean_interval_days[0]-d.mean_interval_days[1],d.derived_mean_difference);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
