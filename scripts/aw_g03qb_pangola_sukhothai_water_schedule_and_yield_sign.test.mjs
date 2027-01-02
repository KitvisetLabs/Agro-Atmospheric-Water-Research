import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qb_pangola_sukhothai_water_schedule_and_yield_sign.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://nutrition.dld.go.th/images/research/research2551.pdf#page=57");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.source_cut_interval_days/d.source_dry_season_water_interval_days,d.conditional_intervals_per_cut);near(d.source_dm_kg_rai_year[3]-d.source_dm_kg_rai_year[0],d.conditional_extreme_yield_diff);near(100*(d.source_dm_kg_rai_year[3]/d.source_dm_kg_rai_year[0]-1),d.conditional_extreme_yield_change_pct);assert.ok(d.source_thai_p!==d.source_english_p);assert.equal(d.p_sign_discrepancy_held,true);assert.equal(d.actual_water_volume_l_rai,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
