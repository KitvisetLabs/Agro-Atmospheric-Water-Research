import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qr_zamorano_transvala_etc_cultivar_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://bdigital.zamorano.edu/items/fe5c5526-3ec0-45b1-b732-6b7293a2cca2");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.etc_mm_week.reduce((a,b)=>a+b,0),d.etc_total_mm);near(d.etc_total_mm*1600,d.conditional_etc_l_rai);near(d.conditional_etc_l_rai/(7*d.planting_weeks),d.conditional_mean_l_rai_day);assert.equal(d.is_pangola,false);assert.equal(d.actual_applied_irrigation_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
