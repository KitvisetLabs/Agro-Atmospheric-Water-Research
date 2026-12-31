import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gi_plessow_cloud_lead_median_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www-docs.b-tu.de/ag-luftchemie-luftreinhaltung/public/pdf_rezPubli/BTU_LC_040.pdf#page=5");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.pb_ug_l.forEach((v,i)=>near(v/1000,d.pb_mg_l[i]));near(d.pb_ug_l[1]*d.lwc_mg_m3_median/1000,d.conditional_product_ng_m3);assert.ok(d.conditional_product_ng_m3!==d.pb_air_ng_m3_median);assert.equal(d.actual_paired_loading,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
