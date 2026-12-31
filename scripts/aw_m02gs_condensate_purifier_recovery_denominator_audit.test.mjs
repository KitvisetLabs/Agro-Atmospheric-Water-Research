import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gs_condensate_purifier_recovery_denominator_audit.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://editoralicuri.com.br/index.php/ojs/article/download/474/361/1887#page=6");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.raw_l_h.reduce((a,b)=>a+b)/5,1.164);near(d.pooled_reject_fraction,d.reject_mean_printed/(d.product_mean_printed+d.reject_mean_printed));near(d.reject_over_product,d.reject_mean_printed/d.product_mean_printed);assert.ok(d.pooled_reject_fraction<d.reject_over_product);near(d.tds_ratio,d.source_tds_raw/d.source_tds_product);assert.notEqual(d.tds_ratio,d.source_text_tds_factor);near(d.conditional_product_l_per_capture_hour,d.raw_mean_printed*d.product_mean_printed/(d.product_mean_printed+d.reject_mean_printed));assert.equal(d.actual_product_per_capture_hour,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
