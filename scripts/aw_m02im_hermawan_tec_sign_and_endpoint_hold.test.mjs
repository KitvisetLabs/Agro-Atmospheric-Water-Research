import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02im_hermawan_tec_sign_and_endpoint_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.mercubuana.ac.id/93797/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.max_ml/d.min_ml,2.7254901960784315);near(1/d.specific_ml_h_w_low,d.conditional_low_kwh_l);near(1/d.specific_ml_h_w_high[1],d.conditional_high_kwh_l[0]);near(1/d.specific_ml_h_w_high[0],d.conditional_high_kwh_l[1]);assert.ok(d.reported_cop.every(x=>x<0));assert.equal(d.full_wall,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
