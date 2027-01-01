import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01le_mejia_visual_annual_rate_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2022/12/h-Cereceda-Schemenauer-Villegas-Osses-1998-Fog-as-a-new.pdf#page=8");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.cuchillas_selected_annual_rates_l_m2_day.reduce((a,b)=>a+b)/3,d.printed_mean);near(d.printed_mean/Math.min(...d.cuchillas_selected_annual_rates_l_m2_day),d.mean_ratio_to_min);assert.ok(d.ocr_error_1997!==d.cuchillas_selected_annual_rates_l_m2_day[1]);assert.ok(d.prueba2_1997_visual!==d.prueba2_1997_ocr);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
