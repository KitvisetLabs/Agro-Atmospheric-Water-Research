import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ov_fukumoto_2003_mealani_site_interval.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03OV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://manoa.hawaii.edu/ctahr/tpalm/pdfs-marianas/pdfs/vol_one/3_Plant%20Growth%20Basics%20and%20Forage%20Resources/pangolagrass%20for%20forage.pdf#page=4");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.waimanalo_4week_lb_acre/d.mealani_4week_lb_acre,d.conditional_site_ratio_4week);near(d.waimanalo_12week_lb_acre/d.mealani_12week_lb_acre,d.conditional_site_ratio_12week);near(d.waimanalo_4week_lb_acre/4,d.conditional_waimanalo_weekly_4week);near(d.waimanalo_12week_lb_acre/12,d.conditional_waimanalo_weekly_12week);assert.ok(d.waimanalo_12week_lb_acre>d.waimanalo_4week_lb_acre&&d.conditional_waimanalo_weekly_12week<d.conditional_waimanalo_weekly_4week);assert.equal(d.actual_pangola_water_demand,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
