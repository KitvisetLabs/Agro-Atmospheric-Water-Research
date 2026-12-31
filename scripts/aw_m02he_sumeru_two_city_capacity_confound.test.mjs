import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02he_sumeru_two_city_capacity_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.35313/ijatr.v3i1.76");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.observed_total_l[i]/d.duration_h,d.averages_l_h[i]);near(d.observed_total_l[1]/d.observed_total_l[0],d.ratio);near(d.observed_total_l[0]-d.author_approx_bandung_l_h*d.duration_h,d.conditional_total_residual_l);assert.ok(d.nominal_hp[1]/d.nominal_hp[0]!==d.ratio);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
