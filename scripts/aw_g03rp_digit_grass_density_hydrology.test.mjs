import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rp_digit_grass_density_hydrology.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://onlinelibrary.wiley.com/doi/10.1111/gfs.12409");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{assert.equal(d.densities_plants_m2.length,5);assert.equal(d.compromise_density[0]*d.rai_m2,d.conditional_plants_rai[0]);assert.equal(d.compromise_density[1]*d.rai_m2,d.conditional_plants_rai[1]);assert.equal(d.third_year_best_density,4);assert.equal(d.actual_pangola_identity,null);assert.equal(d.water_volume_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
