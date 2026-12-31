import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ez_cuevas_fog_collector_applied_water_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01EZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.4067/s0717-92002025000300285");});
test('source-scope arithmetic and controls',()=>{near(d.collector_units_each*d.area_each_m2[0],d.conditional_area_m2[0]);near(d.collector_units_each*d.area_each_m2[1],d.conditional_area_m2[1]);near(d.species_each*d.irrigated_plants_per_species,d.conditional_irrigated_plant_count_each);near(d.conditional_irrigated_plant_count_each*d.irrigation_2021_L_plant,d.conditional_applied_L_site);for(let i=0;i<2;i++)near(d.conditional_applied_L_site/d.conditional_area_m2[i],d.conditional_applied_L_collector_m2[i]);assert.equal(d.actual_harvest_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
