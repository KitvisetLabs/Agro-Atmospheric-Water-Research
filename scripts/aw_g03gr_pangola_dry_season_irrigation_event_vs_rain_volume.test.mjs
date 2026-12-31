import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gr_pangola_dry_season_irrigation_event_vs_rain_volume.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/download/10350/8678#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.source_annual_avg_rain_cm/100*d.plot_ha*10000,d.nominal_annual_rain_m3_plot);for(let i=0;i<d.harvest_age_days.length;i++)assert.equal(Math.floor(d.harvest_age_days[i]/d.approx_irrigation_interval_days),d.synthetic_event_counts[i]);near(d.hay_dm_fraction*d.synthetic_hay_wet_kg,d.synthetic_hay_dm_kg);assert.equal(d.actual_crop_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
