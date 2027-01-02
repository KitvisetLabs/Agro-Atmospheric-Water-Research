import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ma_ortiz_harp_scale_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01MA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://redcol.minciencias.gov.co/Record/UNIANDES2_f83d828866b6be75b4351349d4ec07cc/Details");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.scaled_daily_l*40/d.scaled_area_m2,d.conditional_40m2_l_day);near(d.conditional_40m2_l_day/1600,d.conditional_rai_irrigation_mm_day);assert.equal(d.actual_field_collector,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
