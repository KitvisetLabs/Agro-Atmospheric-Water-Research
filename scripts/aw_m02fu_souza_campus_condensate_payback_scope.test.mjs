import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fu_souza_campus_condensate_payback_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.repositorio.ufal.br/bitstream/riufal/7547/1/An%C3%A1lise%20da%20viabilidade%20t%C3%A9cnica%20e%20econ%C3%B4mica%20do%20aproveitamento%20da%20%C3%A1gua%20proveniente%20dos%20drenos%20dos%20aparelhos%20de%20ar%20condicionado%20do%20campus%20do%20sert%C3%A3o%20da%20Universidade%20Federal%20de%20Alagoas.pdf#page=9");});
test('source arithmetic and negative controls',()=>{near(d.modelled_daily_m3*d.days_month,d.modelled_monthly_m3);near(d.capital_BRL_2020/d.saving_BRL_month,d.conditional_simple_payback);near(d.saving_BRL_month/d.modelled_monthly_m3,d.conditional_avoided_BRL_m3);assert.notEqual(d.conditional_simple_payback,d.source_discounted_payback_months);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
