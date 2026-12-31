import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fg_khoury_lebanon_event_sample_ion_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.apr.2023.101958");});
test('source arithmetic and negative controls',()=>{assert.equal(d.site_sample_counts.reduce((a,v)=>a+v,0),d.sample_sum);assert.notEqual(d.sample_sum,d.reported_events);near(d.EC_uS_cm[1]/1000,2.21);near(d.Zn_ug_L[1]/1000,.3497);near(d.Ni_ug_L[1]/1000,.5855);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
