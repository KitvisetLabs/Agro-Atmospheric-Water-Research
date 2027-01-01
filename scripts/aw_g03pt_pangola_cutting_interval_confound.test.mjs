import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pt_pangola_cutting_interval_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.daf.qld.gov.au/14139/1/Vol_101NS_No_3.pdf#page=104");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.pangola_annual_dm_t_ha[1]/d.pangola_annual_dm_t_ha[0]-1,d.relative_6_vs_3);near(d.pangola_annual_dm_t_ha[2]/d.pangola_annual_dm_t_ha[1]-1,d.relative_12_vs_6);near(d.pangola_annual_dm_t_ha[2]/d.pangola_annual_dm_t_ha[0]-1,d.relative_12_vs_3);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
