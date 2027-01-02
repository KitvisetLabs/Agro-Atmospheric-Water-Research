import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lx_catzuqui_fog_geometry_economic_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://bibdigital.epn.edu.ec/bitstream/15000/22767/1/CD%2012240.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.flat_excess_pct,(d.flat_l_m2_5mo/d.octagonal_l_m2_5mo-1)*100);near(d.conditional_flat_month_l_m2,d.flat_l_m2_5mo/d.months);near(d.conditional_oct_month_l_m2,d.octagonal_l_m2_5mo/d.months);assert.equal(d.conditional_total_area_m2,d.estimated_collectors*d.estimated_area_each_m2);assert.equal(d.actual_cost,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
