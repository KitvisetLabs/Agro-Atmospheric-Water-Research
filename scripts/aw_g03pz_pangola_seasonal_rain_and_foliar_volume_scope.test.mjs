import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pz_pangola_seasonal_rain_and_foliar_volume_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://kukr.lib.ku.ac.th/db/kukr/search_detail/dowload_digital_file/13555/89304#page=1");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.rain_mm_by_cut.reduce((a,b)=>a+b,0),d.gross_total_mm);near(d.gross_total_mm*1600,d.gross_l_rai);near(d.rain_mm_by_cut[3]/d.gross_total_mm,d.last_cut_rain_share);near(d.foliar_source_l_rai_per_application*d.source_foliar_applications,d.conditional_foliar_l_rai);near(d.conditional_foliar_l_rai/1600,d.conditional_foliar_mm);near(d.source_mean_dry_kg_rai/d.source_mean_fresh_kg_rai,d.conditional_dm_fraction);assert.equal(d.root_irrigation_l_rai,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
