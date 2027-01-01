import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ma_philrice_wetseeded_water_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://philjournalsci.dost.gov.ph/wp-content/uploads/2025/07/effects_of_water_and_weed_management_on_weed_density_.pdf#page=6");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<4;i++)near(d.awd_wp_kg_m3[i]/d.cf_wp_kg_m3[i]-1,d.wp_gain[i]);assert.ok(d.awd_yield_t_ha[0]<d.cf_yield_t_ha[0]);assert.equal(d.rain_table_mm[0],d.rain_prose_mm[1]);assert.equal(d.rain_table_mm[1],d.rain_prose_mm[0]);assert.equal(d.local_delivery_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
