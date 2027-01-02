import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02mf_pmu_early_test_cost_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.pmu.edu.sa/attachments/academics/pdf/udp/coe/dept/me/design-atmospheric-water-generator.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.early_volume_ml/d.early_hours,d.conditional_ml_h);near(d.conditional_ml_h*24/1000,d.conditional_l_day);assert.equal(d.bom_sar.reduce((a,b)=>a+b,0),d.printed_bom_sar);assert.equal(d.matched_final_performance,null);assert.equal(d.wall_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
