import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ln_toraja_fog_rainfree_calendar_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repo.ukitoraja.ac.id/id/eprint/1539/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.rainfree_collected_ml/1000/d.rainfree_days/d.collector_m2,d.conditional_rainfree_l_m2_day);near(d.rainfree_collected_ml/1000/d.observed_days/d.collector_m2,d.conditional_known_rainfree_only_per_calendar_l_m2_day);assert.equal(d.rainy_day_volume,null);assert.equal(d.all_calendar_total,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
