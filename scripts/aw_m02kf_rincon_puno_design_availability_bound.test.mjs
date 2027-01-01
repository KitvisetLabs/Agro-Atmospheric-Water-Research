import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kf_rincon_puno_design_availability_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cris.pucp.edu.pe/entities/publication/63a45ea0-d93a-44ae-8d5d-d371a22cc8b2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.design_l_day*d.conditional_days_year,d.conditional_full_design_l_year);assert.equal(d.conditional_support_days+d.conditional_remaining_days,d.conditional_days_year);assert.equal(d.design_l_day*d.conditional_support_days,d.conditional_support_period_l);assert.equal(d.design_l_day*d.conditional_remaining_days,d.conditional_remaining_l);assert.equal(d.conditional_support_period_l+d.conditional_remaining_l,d.conditional_full_design_l_year);assert.equal(d.actual_operating_days,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
