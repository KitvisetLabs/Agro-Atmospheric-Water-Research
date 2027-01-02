import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qx_guadeloupe_pangola_irrigated_seasonal_biomass.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://productions-animales.org/article/download/3976/12282/29790");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.s21_biomass_kg_dm_ha[0]/d.s21_biomass_kg_dm_ha[1],d.conditional_dry_to_wet_s21);near(d.s35_biomass_kg_dm_ha[0]/d.s35_biomass_kg_dm_ha[1],d.conditional_dry_to_wet_s35);near((d.s21_biomass_kg_dm_ha[1]-d.s21_biomass_kg_dm_ha[0])/d.s21_biomass_kg_dm_ha[0],d.conditional_wet_gain_s21);near((d.s35_biomass_kg_dm_ha[1]-d.s35_biomass_kg_dm_ha[0])/d.s35_biomass_kg_dm_ha[0],d.conditional_wet_gain_s35);assert.equal(d.water_only_effect,null);assert.equal(d.actual_metered_water,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
