import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02go_condensate_school_capture_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dex.uem.br/forum-de-extensao-anos-anteriores/10o-forum-de-extensao-2012/utilizacao-da-agua-de-sitemas-de-ar-condicionado-visando-o-desenvolvimento-sustentavel.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.approx_collected_l/(d.units*d.window_h),d.conditional_l_unit_h);near(d.approx_drainage_installation_brl/d.approx_collected_l,d.conditional_brl_per_capacity_l);near(d.alternate_generic_rate_l_h*d.alternate_generic_hours,d.alternate_generic_l);assert.notEqual(d.conditional_l_unit_h,d.alternate_generic_rate_l_h);assert.equal(d.actual_month_l,null);assert.equal(d.actual_eligible_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
