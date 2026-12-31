import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gz_blunt_pangola_stocking_and_water_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/titles%20only/early%20vol%20pdfs/Vol%2012%20No%202/Vol%2012%20%5B2%5D%20Paper%203%20Blunt.pdf#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.intercept_kg_steer_yr-d.slope_kg_per_stocking_unit*d.stocking_steers_ha,d.conditional_steer_gain_kg_yr);near(d.conditional_steer_gain_kg_yr*d.stocking_steers_ha,d.conditional_area_gain_kg_ha_yr);near(d.conditional_area_gain_kg_ha_yr-d.source_max_kg_ha_yr,2.16);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
