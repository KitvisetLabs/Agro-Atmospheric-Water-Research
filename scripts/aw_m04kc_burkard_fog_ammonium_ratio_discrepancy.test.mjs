import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kc_burkard_fog_ammonium_ratio_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04KC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://epic.awi.de/id/eprint/29211/1/Bur2003a.pdf#page=20");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ammonium_fog_ueq_l/d.ammonium_rain_ueq_l,d.independent_ratio);near(d.table_approx_ratio_indexed-d.independent_ratio,d.ratio_residual);assert.equal(d.visual_table_verified,false);assert.equal(d.actual_water_quality,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
