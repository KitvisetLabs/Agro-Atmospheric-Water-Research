import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01mh_bolivia_fog_area_and_family_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01MH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.ucb.edu.bo/server/api/core/bitstreams/a38f1f33-b14f-4236-80f3-fe5cf712d0ef/content");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.approx_l/d.days,d.recompute_l_d);assert.ok(d.recompute_l_d!==d.reported_l_d);near(d.reported_l_d/d.effective_m2,4.6666666667);near(d.reported_l_d/d.baseline_l_d*100,13.125);assert.ok(d.abstract_percent!==d.body_percent);assert.equal(d.usd_m2*d.conditional_m2,d.conditional_usd);assert.equal(d.full_year,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
