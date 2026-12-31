import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ho_zarei_fog_dew_feed_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jwpe.2025.106950");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.dew_mg_cm2_h*.01,.55);near(d.fog_mg_cm2_h*.01,30.55);near(d.fog_mg_cm2_h/d.dew_mg_cm2_h,3055/55);assert.ok(d.dew_efficiency>d.fog_efficiency);assert.equal(d.local_flux,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
