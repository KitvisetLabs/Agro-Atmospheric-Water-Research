import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lw_pixquiac_mercury_reporting_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://tip.zaragoza.unam.mx/index.php/tip/article/download/100/100/100");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.hg_samples_detected_mg_l[0]/d.source_drinking_limit_mg_l,2);assert.equal(d.hg_samples_detected_mg_l[0],d.reported_detection_limit_mg_l);near(d.source_treatment_estimate_usd_m3/1000/d.source_municipal_usd_l,7.1041666667);assert.equal(d.actual_paired_removal,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
