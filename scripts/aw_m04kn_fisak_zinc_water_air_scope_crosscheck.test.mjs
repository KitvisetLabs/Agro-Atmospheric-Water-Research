import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kn_fisak_zinc_water_air_scope_crosscheck.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.degruyterbrill.com/document/doi/10.2478/s11756-009-0080-0/pdf#page=4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_water_zinc_ug_l*d.fog_lwc_g_m3,d.conditional_fog_zinc_ng_m3);near(d.rime_water_zinc_ug_l*d.rime_lwc_g_m3,d.conditional_rime_zinc_ng_m3);near(Math.round(d.conditional_fog_zinc_ng_m3*100)/100,d.author_fog_soluble_zinc_ng_m3);near(Math.round(d.conditional_rime_zinc_ng_m3*100)/100,d.author_rime_soluble_zinc_ng_m3);assert.equal(d.matched_dust_sampling,false);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
