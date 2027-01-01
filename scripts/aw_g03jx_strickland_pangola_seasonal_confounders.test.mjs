import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jx_strickland_pangola_seasonal_confounders.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/titles%20only/early%20vol%20pdfs/Vol%2012%20No%202/Vol%2012%20%5B2%5D%20Paper%205%20Strickland.pdf#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.cool_kg_dm_ha/d.annual_kg_dm_ha,.1015925315760571);near(d.other_cool_kg_dm_ha/d.cool_kg_dm_ha,2.443243243243243);near(d.other_annual_kg_dm_ha/d.annual_kg_dm_ha,1.5348709500274575);near(d.rainfall_mm[1]/d.rainfall_mm[0],1.2176549865229112);near((d.annual_kg_dm_ha-d.cool_kg_dm_ha)/(d.annual_days-d.cool_days),90.88888888888889);assert.equal(d.actual_applied_water_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
