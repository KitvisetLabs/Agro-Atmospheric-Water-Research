import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gp_fisak_event_sample_site_means.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0169-8095(02)00081-9");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.adequate_samples/d.events,d.samples_per_event);for(let i=0;i<3;i++)near(d.urban_max_mean_mg_l[i]/d.mountain_max_mean_mg_l[i],d.ratios[i]);assert.ok(d.adequate_samples>d.events);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
