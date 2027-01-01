import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ke_khan_condensate_credit_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.ijert.org/energy-recovery-through-air-conditioning-machines-condensate");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.abstract_l_h/d.latent_ratio_l_h_per_kw,d.conditional_latent_kw);near(d.discussion_water_aed_month+d.discussion_electricity_aed_month,d.discussion_printed_total_aed_month);near(d.discussion_printed_total_aed_month-d.abstract_aed_month,d.abstract_residual_aed_month);assert.ok(d.conclusion_l_h!==d.abstract_l_h);assert.equal(d.actual_wall_kwh_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
