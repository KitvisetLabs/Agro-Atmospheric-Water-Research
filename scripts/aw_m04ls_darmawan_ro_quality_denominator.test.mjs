import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ls_darmawan_ro_quality_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://journals.uho.ac.id/artikel/17943/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((1-d.turbidity_after_ntu/d.turbidity_before_ntu)*100,d.turbidity_change_pct);near((1-d.nitrate_after_mg_l/d.nitrate_before_mg_l)*100,d.nitrate_change_pct);assert.equal(d.coliform_after_cfu_100ml,0);assert.equal(d.log_reduction,null);assert.equal(d.sample_n,null);assert.equal(d.water_recovery_fraction,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
