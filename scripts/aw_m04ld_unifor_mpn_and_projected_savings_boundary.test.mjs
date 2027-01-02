import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ld_unifor_mpn_and_projected_savings_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ojs.unifor.br/tec/article/download/5700/4639/19251#page=1");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.projected_m3_day*d.working_days_month,d.projected_month_m3);near(d.projected_month_m3*d.projected_tariff_brl_m3,d.projected_month_brl);assert.ok(d.positive_ecoli_mpn>0);assert.equal(d.actual_replicate_count,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
