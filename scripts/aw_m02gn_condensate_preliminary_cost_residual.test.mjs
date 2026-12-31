import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gn_condensate_preliminary_cost_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.ufsc.br/bitstream/handle/123456789/229635/ENSUS_2020_paper_158.pdf?isAllowed=y&sequence=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.counts.reduce((s,c,i)=>s+c*d.late_l_h[i]*d.daily_hours[i],0),d.modeled_daily_l);near(d.modeled_daily_l*d.model_days,d.modeled_month_l);near(d.modeled_daily_l/1000*d.reported_tariff_brl_m3,d.conditional_day_saving_brl);near(d.modeled_month_l/1000*d.reported_tariff_brl_m3,d.conditional_month_saving_brl);near(d.capex_proposal_brl/d.conditional_month_saving_brl,d.conditional_payback_months);assert.notEqual(d.reported_day_saving_brl*d.model_days,d.reported_month_saving_brl);assert.equal(d.actual_paid_savings,null);assert.equal(d.actual_eligible_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
