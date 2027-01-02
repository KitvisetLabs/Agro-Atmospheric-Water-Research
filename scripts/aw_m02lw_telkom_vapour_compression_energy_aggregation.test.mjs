import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lw_telkom_vapour_compression_energy_aggregation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://openlibrarypublications.telkomuniversity.ac.id/index.php/engineering/en/article/download/24175/23160/47853");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{const sum=a=>a.reduce((x,y)=>x+y,0);near(sum(d.energy_kwh),d.recomputed_energy_total_kwh);near(sum(d.rate_ml_h)*d.trial_hours/1000,d.recomputed_volume_l);near(d.recomputed_energy_total_kwh/d.recomputed_volume_l,d.recomputed_pooled_sec);near(sum(d.rate_ml_h)/6,d.recomputed_mean_rate);near(sum(d.printed_sec)/6,d.recomputed_mean_printed_sec);assert.ok(d.printed_mean_sec!==d.recomputed_mean_printed_sec);assert.equal(d.wall_boundary_verified,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
