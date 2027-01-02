import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03sd_coimbatore_water_efficiency_vs_yield.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03SD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://researchjournal.co.in/upload/assignments/12_849-852.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.t1_yield_kg_ha[i]/d.t1_wue_kg_ha_mm[i],d.conditional_wue_implied_mm[i]);assert.ok(d.t10_yield_kg_ha[i]>d.t1_yield_kg_ha[i]);assert.ok(d.t3_yield_kg_ha[i]<d.t1_yield_kg_ha[i]);}assert.equal(d.metered_cumulative_mm,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
