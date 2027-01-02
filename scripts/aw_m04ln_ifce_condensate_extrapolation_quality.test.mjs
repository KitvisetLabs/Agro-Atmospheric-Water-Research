import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ln_ifce_condensate_extrapolation_quality.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.inovagri.org.br/revista/index.php/rbai/article/download/1370/pdf_682");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.daily_estimate_l/d.sample_points*d.campus_units,d.conditional_campus_l_day);near(d.ctt_nonzero_points/d.sample_points,.5);near(d.ctt_over_500_points/d.sample_points,.15);assert.ok(d.ph_table_mean!==d.ph_prose_mean);assert.ok(d.ph_table_max!==d.ph_prose_max);assert.equal(d.actual_campus_meter,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
