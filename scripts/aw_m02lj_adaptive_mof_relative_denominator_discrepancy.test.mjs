import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lj_adaptive_mof_relative_denominator_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.nature.com/articles/s41467-022-32642-0?error=cookies_not_supported");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(100*(d.adaptive_l_kg_day-d.active_l_kg_day)/d.active_l_kg_day,d.relative_to_active_pct);near(100*(d.adaptive_l_kg_day-d.active_l_kg_day)/d.adaptive_l_kg_day,d.fraction_adaptive_pct);assert.ok(Math.abs(d.source_more_pct-d.relative_to_active_pct)>9);assert.equal(d.denominator_discrepancy_held,true);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
