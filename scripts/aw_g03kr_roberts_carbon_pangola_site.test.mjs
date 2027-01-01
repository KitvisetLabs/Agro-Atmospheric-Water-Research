import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kr_roberts_carbon_pangola_site.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/titles%20only/early%20vol%20pdfs/Vol%203%20No%202/Vol%203%5B2%5D%203%20Roberts%20109-116.pdf#page=7");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.east_pinjar_kg_ha_annual*.16,d.east_kg_rai);near(d.west_pinjar_kg_ha_annual*.16,d.west_kg_rai);near(d.west_pinjar_kg_ha_annual-d.east_pinjar_kg_ha_annual,d.west_minus_east_kg_ha);near(d.west_minus_east_kg_ha/d.east_pinjar_kg_ha_annual*100,d.west_relative_pct);assert.equal(d.actual_irrigation_volume,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
