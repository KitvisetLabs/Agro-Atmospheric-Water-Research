import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03od_queensland_urannah_proposal_area_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.dpi.qld.gov.au/10385/1/Annual%20Reports_QDPI_1969-1970.pdf#page=37");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.source_potential_acres_upper*d.m2_acre/1600,d.conditional_area_rai);assert.equal(d.scope_crop_list.length,4);assert.equal(d.actual_pangola_area_rai,null);assert.equal(d.actual_rice_area_rai,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
