import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lq_biomass_sorbent_uptake_mass_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubs.acs.org/doi/abs/10.1021/acssuschemeng.3c06321");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.uptake_g_g*d.conditional_dry_sorbent_kg,d.conditional_uptake_kg);near(d.conditional_uptake_kg*d.conditional_recovery_fraction,d.conditional_recovered_kg);assert.equal(d.pangola_identity,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
