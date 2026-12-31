import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ge_cloud_peroxide_censoring_activity_range.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S1352-2310(00)00358-7");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(d.pH_range[1]-d.pH_range[0]),d.hydrogen_activity_ratio);near(d.peroxide_max_uM*34.0147/1000,d.synthetic_all_h2o2_mg_l);assert.equal(d.peroxide_min,null);assert.ok(d.peroxide_min_censored);assert.equal(d.actual_h2o2_mg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
