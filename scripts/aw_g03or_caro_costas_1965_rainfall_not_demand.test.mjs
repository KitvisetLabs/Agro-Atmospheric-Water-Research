import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03or_caro_costas_1965_rainfall_not_demand.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.researchgate.net/publication/346210896_Productivity_of_Intensively_Managed_Pastures_of_Five_Grasses_on_Steep_Slopes_in_the_Humid_Mountains_of_Puerto_Rico");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.rainfall_in_year*25.4,d.rainfall_mm_year);near(d.rainfall_mm_year*1600,d.conditional_gross_rain_l_rai_year);near(d.conditional_gross_rain_l_rai_year/365,d.conditional_gross_rain_l_rai_day);assert.equal(d.actual_pangola_only_water_requirement,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
