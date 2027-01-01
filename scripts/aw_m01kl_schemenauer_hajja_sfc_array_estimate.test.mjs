import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kl_schemenauer_hajja_sfc_array_estimate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2023/07/i-Schemenauer-et-al-2004-Fog-Collection-Hajja.pdf#page=4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.lfc_count*d.lfc_area_m2*d.source_best_sfc_l_m2_day,d.conditional_array_l_day);near(d.conditional_array_l_day,d.reported_array_l_day_estimate);assert.ok(d.sfc_count>d.site_count);assert.equal(d.actual_total_array_l_day,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
