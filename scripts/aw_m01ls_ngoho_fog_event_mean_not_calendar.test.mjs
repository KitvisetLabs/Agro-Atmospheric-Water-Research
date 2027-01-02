import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ls_ngoho_fog_event_mean_not_calendar.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://download.garuda.kemdikbud.go.id/article.php?article=312279&title=TEKNOLOGI+PEMANEN+KABUT+FOG+HARVESTING+SEBAGAI+SOLUSI+MENGATASI+MASALAH+KEKERINGAN+PADA+DATARAN+TINGGI&val=7395#page=1");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.derived_sum_l/d.observed_rows,d.derived_mean_l);near(d.wet_fog_observation_l[0]/d.wet_fog_observation_h[0]/d.model4_area_m2,d.per_h_rates[0]);near(d.wet_fog_observation_l[1]/d.wet_fog_observation_h[1]/d.model4_area_m2,d.per_h_rates[1]);assert.equal(d.calendar_days_observed,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
