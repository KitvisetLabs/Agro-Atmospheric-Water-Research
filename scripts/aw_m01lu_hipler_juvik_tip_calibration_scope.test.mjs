import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lu_hipler_juvik_tip_calibration_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://acp.copernicus.org/articles/26/14367/2026/acp-26-14367-2026.html");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.collector_diameter_cm*d.collector_height_cm,515.62);near(d.reported_ml_per_mm/d.tip_ml,d.tips_per_mm);near(d.reported_ml_per_mm/1000/(d.source_silhouette_cm2/10000),d.conditional_l_m2_per_mm);near(d.prior_forzini_mm_y*d.conditional_l_m2_per_mm,d.conditional_forzini_if_same_gauge_mm_l_m2_y);assert.ok(d.conditional_forzini_if_same_gauge_mm_l_m2_y<d.prior_forzini_mm_y*d.prior_printed_equation_factor);assert.equal(d.forzini_raw_calibration,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
