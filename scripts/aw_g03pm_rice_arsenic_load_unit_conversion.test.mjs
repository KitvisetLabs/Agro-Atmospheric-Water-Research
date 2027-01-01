import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pm_rice_arsenic_load_unit_conversion.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pmc.ncbi.nlm.nih.gov/articles/PMC3013251/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.irrigation_depth_mm*d.hectare_m2,d.conditional_volume_l);for(let i=0;i<2;i++)near(d.groundwater_mg_l[i]*d.conditional_volume_l/1e6,d.estimated_load_kg_ha[i]);assert.equal(d.field_actual,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
