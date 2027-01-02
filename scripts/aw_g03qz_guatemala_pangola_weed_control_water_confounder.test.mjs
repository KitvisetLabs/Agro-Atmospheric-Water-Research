import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qz_guatemala_pangola_weed_control_water_confounder.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.cytcunoc.gt/wp-content/uploads/2017/10/Gomez-Juarez-Julio-Cesar-2013.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.manual_weed_control_dm_t_ha-d.untreated_dm_t_ha,d.conditional_manual_minus_control_t_ha);near(d.conditional_manual_minus_control_t_ha/d.untreated_dm_t_ha,d.conditional_relative_gain);near(d.conditional_manual_minus_control_t_ha*1000*.16,d.conditional_manual_minus_control_kg_rai);assert.ok(d.reported_rainy_months!==d.calendar_may_dec_months);assert.equal(d.actual_metered_irrigation,null);assert.equal(d.water_only_effect,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
