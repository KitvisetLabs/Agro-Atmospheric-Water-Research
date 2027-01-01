import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03oa_chakravorty_rice_rct_price_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.23846/DPW1IE108");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.level_effect_cm[0]+d.level_effect_cm[1],d.conditional_combined_level_cm);near(d.dry_effect_fraction[0]+d.dry_effect_fraction[1],d.conditional_combined_dry_fraction);near(d.conditional_combined_level_cm/d.level_cm_base*100,d.conditional_relative_level_pct);near(d.conditional_combined_dry_fraction/d.dry_control_fraction*100,d.conditional_relative_dry_pct);assert.ok(d.conditional_combined_dry_fraction>0);assert.equal(d.actual_irrigation_withdrawal_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
