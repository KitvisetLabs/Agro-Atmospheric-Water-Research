import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kz_keim_vera_fog_class_collection_share.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01KZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0169809524005295");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.event_shares_percent.reduce((a,b)=>a+b,0),100);near(d.monthly_water_shares_percent.reduce((a,b)=>a+b,0),100);near(d.monthly_water_shares_percent[0]/d.event_shares_percent[0],d.conditional_normalized_advective);near((d.monthly_water_shares_percent[1]/d.event_shares_percent[1])/(d.monthly_water_shares_percent[0]/d.event_shares_percent[0]),d.conditional_relative_index);assert.equal(d.actual_matched_event_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
