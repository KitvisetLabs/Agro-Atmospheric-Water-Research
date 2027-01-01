import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ow_chou_2016_rice_irrigation_table_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03OW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pdfs.semanticscholar.org/8c7a/445bcd3c08d3b7e22deee2be100949d757a1.pdf#page=8");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.table_first_awdi_water_m3/d.table_first_fi_water_m3,d.conditional_first_irrigation_ratio);near(d.table_first_awdi_yield_g_m2/d.table_first_fi_yield_g_m2,d.conditional_first_yield_ratio);near(d.table_second_awdi_water_m3/d.table_second_fi_water_m3,d.conditional_second_irrigation_ratio);assert.ok(d.conditional_second_irrigation_ratio>1);assert.equal(d.table_second_fi_yield_g_m2-d.prose_second_fi_yield_g_m2,60);assert.equal(d.prose_second_ai_yield_g_m2-d.table_second_ai_yield_g_m2,176);assert.equal(d.local_water_claim,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
