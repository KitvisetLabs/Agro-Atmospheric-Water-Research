import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kj_fogquest_historical_israel_event_overlap.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/projects/pending-projects/israel/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_same_days_dew+d.synthetic_same_days_fog-d.synthetic_overlap_range[1],d.conditional_union_range[0]);near(d.synthetic_same_days_dew+d.synthetic_same_days_fog-d.synthetic_overlap_range[0],d.conditional_union_range[1]);assert.equal(d.actual_harvest_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
