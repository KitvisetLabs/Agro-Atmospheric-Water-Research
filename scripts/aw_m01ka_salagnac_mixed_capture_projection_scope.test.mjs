import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ka_salagnac_mixed_capture_projection_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/past-projects/haiti-salagnac-plateau");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.best_sites/d.pilot_sites,d.conditional_best_site_share);near(d.best_selected_mean_l_m2_day*d.conditional_month_days,d.reported_month_l_m2);near(d.best_selected_mean_l_m2_day*d.projected_lfc_area_m2,d.source_lfc_projected_l_day);assert.equal(d.source_includes_rain,true);assert.equal(d.actual_fog_only_output_l,null);assert.equal(d.actual_lfc_delivery_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
