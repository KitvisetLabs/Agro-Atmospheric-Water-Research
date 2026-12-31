import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jg_zhang_ratoon_heat_reversal.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1186/s12870-026-09118-0");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.T3_normal_ratoon_yield_gain+d.T3_hot_ratoon_yield_loss,.4047);near((1+d.T3_normal_ratoon_yield_gain)/(1+d.T3_normal_ratoon_WUE_gain),1.241/1.33);near((1-d.T3_hot_ratoon_yield_loss)/(1-d.T3_hot_ratoon_WUE_loss),.8363/.8966);assert.equal(d.water_denominator_matched,null);assert.equal(d.AWG_service,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
