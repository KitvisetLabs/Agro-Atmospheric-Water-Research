import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pn_thai_forage_waterlogging_cultivar_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/Abstracts/Vol_37_2003/Abs_01_03_pp20_32.html");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.reported_annual_rain_mm*10000,d.conditional_rain_l_ha);near(d.pan_max_wet_season_dm_gt_kg_ha/d.window_months,d.conditional_monthly_avg_gt_dm_kg_ha);assert.equal(d.pangola_transfer,false);assert.ok(d.jarra_species!=='Digitaria decumbens');});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
