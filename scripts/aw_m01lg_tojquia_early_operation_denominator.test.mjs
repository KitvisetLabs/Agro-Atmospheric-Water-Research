import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lg_tojquia_early_operation_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://meetingorganizer.copernicus.org/FOGDEW2010/FOGDEW2010-122-2.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_average_l_day/d.collectors,d.conditional_average_per_collector_l_day);near(d.reported_average_l_day/d.minimum_people_exclusive,d.conditional_person_upper_l_day);assert.ok(d.reported_average_l_day/(d.minimum_people_exclusive+1)<d.conditional_person_upper_l_day);assert.equal(d.exact_person_count,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
