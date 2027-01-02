import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lt_duarte_storage_control_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.ufersa.edu.br/server/api/core/bitstreams/96f08b2c-d1ec-43c2-8300-bfa5ca13dacd/content");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{assert.equal(d.estimated_parts_brl.reduce((a,b)=>a+b,0),d.estimated_control_cost_brl);assert.equal(d.estimated_control_cost_brl,d.reported_total_brl);assert.equal(d.listed_failure_modes,4);assert.equal(d.actual_installed_cost,null);assert.equal(d.measured_eligible_l,null);assert.equal(d.quality_monitoring,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
