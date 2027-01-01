import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nd_chang_pangola_hay_moisture_denominator_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03ND");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tlri.gov.tw/view.php?id=1734&subtheme=&theme=livestock_research");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.reported_moisture_decrease_first[2]-d.reported_moisture_decrease_first[0],d.first_high_minus_low);near(d.reported_moisture_decrease_second[2]-d.reported_moisture_decrease_second[0],d.second_high_minus_low);assert.equal(d.actual_water_removed_kg,null);assert.equal(d.actual_field_irrigation_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
