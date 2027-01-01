import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kx_mcgrail_2023_dual_capture_water_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patentimages.storage.googleapis.com/3e/7d/72/356d7f4d7bc98d/US20230233989A1.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_incoming_water_kg-d.synthetic_post_water_bed_kg,d.synthetic_captured_first_bed_kg);near(d.synthetic_post_co2_bed_kg-d.synthetic_post_water_bed_kg,d.synthetic_co2_bed_release_kg);near(d.synthetic_incoming_water_kg-d.synthetic_post_co2_bed_kg,d.synthetic_net_air_removal_kg);near(d.synthetic_captured_first_bed_kg/d.synthetic_net_air_removal_kg,1.2);assert.equal(d.actual_liquid_delivery_kg,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
