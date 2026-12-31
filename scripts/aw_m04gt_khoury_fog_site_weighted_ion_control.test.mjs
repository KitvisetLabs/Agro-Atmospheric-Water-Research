import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gt_khoury_fog_site_weighted_ion_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.mdpi.com/2813-4168/2/3/14");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.sample_count.reduce((a,b)=>a+b,0),42);near(d.site_mean_ueq_l.reduce((a,v,i)=>a+v*d.sample_count[i],0)/42,d.conditional_count_weighted_ueq_l);near(d.site_mean_ueq_l.reduce((a,v)=>a+v,0)/4,d.unweighted_site_mean_ueq_l);assert.ok(d.conditional_count_weighted_ueq_l!==d.unweighted_site_mean_ueq_l);assert.ok(d.reported_2018_2021_anion_deficiency);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
