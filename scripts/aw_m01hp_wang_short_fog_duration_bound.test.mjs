import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hp_wang_short_fog_duration_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acs.est.3c09504");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.flux_g_m2_h/10,d.reported_alt_mg_cm2_h);near(d.flux_g_m2_h*d.window_h,403.86);near(d.flux_g_m2_h/(1+d.improvement_lower_pct/100),67.31/2.3);assert.equal(d.local_flux,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
