import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03no_philrice_2014_report_rainfall_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.philrice.gov.ph/wp-content/uploads/2016/04/Special-Projects-2015.pdf#page=144");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.dry_cf_i_mm-d.dry_awd_i_mm,d.dry_difference_mm);near(d.dry_difference_mm/d.dry_cf_i_mm,d.dry_relative_saving);near(d.dry_difference_mm*1600,d.dry_conditional_difference_l_rai);near((d.wet_cf_i_mm-d.wet_awd_i_mm)/d.wet_cf_i_mm,d.wet_i_relative_saving);near((d.wet_cf_total_mm-d.wet_awd_total_mm)/d.wet_cf_total_mm,d.wet_total_relative_saving);assert.equal(d.wet_cf_total_mm-d.wet_cf_i_mm,d.wet_awd_total_mm-d.wet_awd_i_mm);assert.equal(d.actual_local_crop_requirement,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
