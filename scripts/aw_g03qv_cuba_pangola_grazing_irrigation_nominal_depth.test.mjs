import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qv_cuba_pangola_grazing_irrigation_nominal_depth.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://biblat.unam.mx/hevila/Revistacubanadecienciaagricola/2010/vol44/no1/4.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.irrigation_events*d.event_depth_mm,d.conditional_season_depth_mm);near(d.conditional_season_depth_mm*1600,d.conditional_l_rai);near(d.conditional_season_depth_mm*10*d.area_ha,d.conditional_full_area_m3);near(d.n_dry_kg_ha/(d.n_dry_kg_ha+d.n_wet_kg_ha),d.dry_n_fraction);assert.ok(d.availability_high_kg_dm_animal_day>d.availability_low_kg_dm_animal_day);assert.equal(d.water_only_effect,null);assert.equal(d.actual_metered_delivery,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
