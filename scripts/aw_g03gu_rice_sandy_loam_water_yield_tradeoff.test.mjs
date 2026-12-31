import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gu_rice_sandy_loam_water_yield_tradeoff.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.ijat-aatsea.com/pdf/v9_n6_13_November/17_IJAT_2013_9%286%29_Plant%20Science-B.%20Wiangsamut.pdf#page=10");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.awd20_m3_ha/d.cf_m3_ha,d.awd20_saving);near(1-d.awd30_m3_ha/d.cf_m3_ha,d.awd30_saving);near(d.awd20_yield_t_ha/d.cf_yield_t_ha-1,d.awd20_yield_change);near(d.awd30_yield_t_ha/d.cf_yield_t_ha-1,d.awd30_yield_change);near(d.awd20_yield_t_ha*1000/d.awd20_m3_ha,d.awd20_ratio_of_means_wp);near(d.awd30_yield_t_ha*1000/d.awd30_m3_ha,d.awd30_ratio_of_means_wp);assert.ok(d.awd30_saving>d.awd20_saving&&d.awd30_yield_change<0);assert.equal(d.actual_AWG_supply,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
