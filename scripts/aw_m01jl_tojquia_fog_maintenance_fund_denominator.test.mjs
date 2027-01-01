import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jl_tojquia_fog_maintenance_fund_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://backoffice.biblio.ugent.be/download/8633960/8633961#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_dry_l_day/d.area_m2,d.derived_l_m2_day);near(d.reported_dry_l_day/d.collectors,d.derived_l_collector_day);for(let i=0;i<2;i++)near(d.maintenance_fee_gtq_per_2mo[i]*6,d.conditional_annual_fee_gtq[i]);assert.equal(d.actual_annual_water_l,null);assert.equal(d.fund_collection_total,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
