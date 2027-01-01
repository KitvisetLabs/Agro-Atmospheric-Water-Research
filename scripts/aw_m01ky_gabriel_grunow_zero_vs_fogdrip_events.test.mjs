import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ky_gabriel_grunow_zero_vs_fogdrip_events.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01KY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/wp-content/uploads/2024/02/k-Reunion-Island-Gabriel-and-Jauze-2008-Fog_water_interception.pdf#page=5");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_only_zero_grunow/(d.fog_only_zero_grunow+d.fog_only_positive_grunow),d.relative_zero_count);near(d.zero_grunow_throughfall_mm/(d.zero_grunow_throughfall_mm+d.positive_grunow_throughfall_mm),d.relative_zero_throughfall);assert.ok(d.relative_zero_count>d.relative_zero_throughfall);assert.equal(d.actual_collector_efficiency,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
