import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jy_junhamakasit_rice_integrated_baseline_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.48048/abcj.2025.261");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.awd_m3_rai_range[0]/d.traditional_m3_rai,.40044411547002223);near(1-d.awd_m3_rai_range[1]/d.traditional_m3_rai,.3264248704663213);near(d.traditional_yield_kg_rai/d.traditional_m3_rai,.549459659511473);near(d.integrated_yield_kg_rai/d.awd_m3_rai_range[1],.8926703296703297);near(d.integrated_net_thb_rai-d.traditional_net_thb_rai,497.37);assert.equal(d.actual_awg_supply_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
