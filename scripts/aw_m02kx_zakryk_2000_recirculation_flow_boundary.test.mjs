import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kx_zakryk_2000_recirculation_flow_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02KX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US6029461A/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_atmosphere_capture_l+d.synthetic_opening_inventory_l,d.synthetic_dispensed_l+d.synthetic_closing_inventory_l);near(d.synthetic_whole_meter_kwh/d.synthetic_loop_throughput_l,d.synthetic_loop_denominator_kwh_l);near(d.synthetic_whole_meter_kwh/d.synthetic_atmosphere_capture_l,d.synthetic_gross_capture_kwh_l);assert.ok(d.synthetic_loop_denominator_kwh_l<d.synthetic_gross_capture_kwh_l);assert.equal(d.actual_loop_flow,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
