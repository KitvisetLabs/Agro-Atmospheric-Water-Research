import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04iy_fuji_peroxide_ph_range_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosres.2006.02.021");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(d.ph_range[1]-d.ph_range[0]),d.h_activity_ratio);near(d.peroxide_umol_l_range[1]/d.peroxide_umol_l_range[0],d.peroxide_endpoint_ratio);near(d.sites_alt_m[0]-d.sites_alt_m[1],d.alt_difference_m);assert.equal(d.raw_samples_only,true);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
