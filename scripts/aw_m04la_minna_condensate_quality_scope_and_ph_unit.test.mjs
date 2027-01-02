import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04la_minna_condensate_quality_scope_and_ph_unit.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://journal.futminna.edu.ng/index.php/jostmed/issue/download/113/580#page=1");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.tds_mean_mg_l-d.tds_reported_plusminus_mg_l,d.conditional_tds_numeric_low);near(d.tds_mean_mg_l+d.tds_reported_plusminus_mg_l,d.conditional_tds_numeric_high);assert.equal(d.ph_unit_hold,true);assert.equal(d.lead_detection_limit,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
