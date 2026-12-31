import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gq_condensate_garanhuns_monthly_row_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.editorarealize.com.br/editora/anais/conimas-e-conidis/2019/TRABALHO_EV133_MD1_SA39_ID1467_01112019134818.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const sum=d.per_unit_mean_l_h.reduce((a,b)=>a+b,0);near(sum,d.row_sum_l_h);near(sum/4,d.abstract_mean_l_h);near(sum*d.hours_day*d.days,d.recomputed_all_units_l);near(d.printed_month_l/(d.hours_day*d.days),d.printed_implied_hour_sum);near(d.recomputed_all_units_l-d.printed_month_l,d.residual_l);near(d.per_unit_mean_l_h.slice(0,3).reduce((a,b)=>a+b,0)*d.hours_day*d.days,d.conditional_excluding_last_unit_l);assert.equal(d.actual_month_l,null);assert.equal(d.actual_eligible_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
