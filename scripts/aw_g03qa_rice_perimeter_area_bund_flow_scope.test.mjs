import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qa_rice_perimeter_area_bund_flow_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2008WR007542");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.perimeter_area_m_inv[1]/d.perimeter_area_m_inv[3],d.conditional_geometry_ratio);near(d.conditional_equal_bund_flux_factor,d.conditional_geometry_ratio);assert.equal(d.actual_field_bund_flow_l_day,null);assert.equal(d.actual_crop_irrigation_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
