import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gd_cloud_se_speciation_acidity_lab_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosres.2022.106253");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.cloud_h_activity_proxy,10**(-d.mean_cloud_pH));near(d.lab_h_activity_proxy,10**(-d.lab_pH_approx));near(d.lab_h_activity_proxy/d.cloud_h_activity_proxy,d.lab_cloud_activity_ratio);assert.equal(d.actual_total_se_mg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
