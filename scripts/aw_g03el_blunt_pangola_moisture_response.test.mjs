import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03el_blunt_pangola_moisture_response.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1071/EA9780825");});
test('source arithmetic and negative controls',()=>{near(d.dry_yield_kg_ha[1]/d.dry_yield_kg_ha[0]-1,d.yield_gain);near(d.year1_available_moisture_mm[1]-d.year1_available_moisture_mm[0],d.moisture_stock_difference_mm);near(d.moisture_stock_difference_mm*1600,d.conditional_stock_equivalent_L_rai);near((d.dry_yield_kg_ha[1]-d.dry_yield_kg_ha[0])*.16,d.year1_dm_difference_kg_rai);assert.equal(d.actual_irrigation_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
