import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lm_syria_flat_cylinder_unit_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pdfs.semanticscholar.org/8ffd/25568422f630a76ae6ffd1f399d0632de0ba.pdf#page=6");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.flat_st1_l_m2_day/d.flat_st2_l_m2_day,d.flat_site_ratio);near(d.cyl_st1_l_device_day/d.cyl_st2_l_device_day,d.cyl_site_ratio);assert.equal(d.geometry_normalized_ratio,null);assert.equal(d.calendar_annual_yield,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
