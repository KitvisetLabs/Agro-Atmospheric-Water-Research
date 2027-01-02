import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lo_north_toraja_monthly_volume_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://journals.ukitoraja.ac.id/index.php/dynamicsaint/article/download/884/704");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.table_monthly_ml[i]-d.abstract_monthly_ml[i],d.monthly_residual_table_minus_abstract[i]);assert.equal(d.table_monthly_ml.reduce((a,b)=>a+b),d.total_ml_both);assert.equal(d.abstract_monthly_ml.reduce((a,b)=>a+b),d.weekly_total_ml);near(d.total_ml_both/d.calendar_days.reduce((a,b)=>a+b),d.conditional_known_calendar_ml_day);near(d.total_ml_both/d.rainfree_days.reduce((a,b)=>a+b),d.conditional_known_rainfree_ml_day);assert.equal(d.actual_rainy_day_mixed_water,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
