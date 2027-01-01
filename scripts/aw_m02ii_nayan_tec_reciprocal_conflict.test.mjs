import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ii_nayan_tec_reciprocal_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02II");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://iccesd.kuet.ac.bd/Papers/453.pdf#page=6");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const g=d.row_g.reduce((a,b)=>a+b,0),h=d.row_g.length*d.duration_h_each;assert.equal(g,416);assert.equal(h,24);near(g/1000,d.conditional_gross_l);near(d.conditional_gross_l/(d.body_power_kw*h),d.conditional_l_kwh);near(1/d.conditional_l_kwh,d.conditional_kwh_l);assert.ok(Math.abs(d.printed_l_kwh-d.conditional_l_kwh)>18);assert.equal(d.wall_meter_matched,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
