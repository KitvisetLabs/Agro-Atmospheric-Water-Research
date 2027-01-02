import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lc_eub_tds_mean_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://iarjset.com/wp-content/uploads/2023/10/IARJSET.2023.101001.pdf#page=3");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.tds_mg_l.reduce((a,b)=>a+b,0)/3,d.recomputed_tds_mg_l);near(d.turbidity_ntu.reduce((a,b)=>a+b,0)/3,d.recomputed_turbidity_ntu);assert.ok(d.abstract_tds_mg_l!==d.recomputed_tds_mg_l);assert.ok(d.abstract_turbidity_ntu!==d.recomputed_turbidity_ntu);assert.equal(d.microbial_results,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
