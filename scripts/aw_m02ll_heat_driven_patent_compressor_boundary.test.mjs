import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ll_heat_driven_patent_compressor_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patentimages.storage.googleapis.com/ea/65/b9/dba28d4a616565/WO2024148434A1.pdf#page=28");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.conventional_compressor_w*24/1000/d.conventional_l_day,d.conditional_24h_compressor_kwh_l[0]);near(d.heat_driven_compressor_w*24/1000/d.heat_driven_l_day,d.conditional_24h_compressor_kwh_l[1]);near(d.heat_driven_l_day/d.conventional_l_day,d.output_ratio);near(1-d.source_kwh_l[1]/d.source_kwh_l[0],d.source_sec_relative_drop);for(let i=0;i<2;i++)near(d.source_cost_cents_l[i]/d.source_kwh_l[i],d.conditional_cents_kwh[i]);assert.equal(d.actual_wall_energy_kwh,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
