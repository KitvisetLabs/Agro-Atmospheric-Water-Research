import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03os_dittmar_2010_soil_stock_balance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/20235529/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.as_input_kg_ha_year-d.as_accumulation_kg_ha_year,d.as_loss_kg_ha_year);near(d.as_accumulation_kg_ha_year/d.as_input_kg_ha_year,d.conditional_retained_fraction);near(d.as_loss_kg_ha_year-d.monsoon_loss_range_kg_ha_year[0],d.percolation_loss_up_to_kg_ha_year);assert.ok(d.as_loss_kg_ha_year-d.monsoon_loss_range_kg_ha_year[1]<0);assert.equal(d.actual_permanent_removal,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
