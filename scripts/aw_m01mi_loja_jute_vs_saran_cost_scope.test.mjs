import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01mi_loja_jute_vs_saran_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01MI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dspace.ups.edu.ec/bitstream/123456789/21155/1/UPS-CT009290.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.jute_total_l-d.saran_total_l,3.4);near(d.jute_capex_usd/d.jute_total_l,d.conditional_capex_observed_l[0]);near(d.saran_capex_usd/d.saran_total_l,d.conditional_capex_observed_l[1]);assert.ok(d.conditional_capex_observed_l[0]>d.conditional_capex_observed_l[1]);assert.equal(d.actual_fog_only_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
