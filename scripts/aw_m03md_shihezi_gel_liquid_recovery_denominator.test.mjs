import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03md_shihezi_gel_liquid_recovery_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03MD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://lwtj.shzu.edu.cn/openfile?dbid=72&lwsing=e14d6e97642be24a6a82ca00d11470f2&objid=54_57_54_53_50");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.conditional_liquid_uptake_fraction,d.liquid_g_g/d.uptake_g_g[3]);assert.ok(d.conditional_liquid_uptake_fraction<d.reported_release_60min_fraction);assert.equal(d.matched_exact_runs,null);assert.equal(d.wall_energy_kwh,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
