import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hr_wu_active_area_fog_feed_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1038/s41467-025-65169-1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.active_cm2*d.rate_mg_cm2_h/1000,39.785848);near(d.array_mass_lower_g/(d.array_minutes/60),79.2);near(39.785848/d.feed_ml_h,.0265238986667);near(d.coupon_yuan/(39.785848/1000),97.52211389336);assert.equal(d.LCOW,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
