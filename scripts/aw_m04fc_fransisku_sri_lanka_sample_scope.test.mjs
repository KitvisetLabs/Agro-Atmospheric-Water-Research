import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fc_fransisku_sri_lanka_sample_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://journals.sjp.ac.lk/index.php/fesympo/article/view/7103");});
test('source arithmetic and negative controls',()=>{assert.equal(d.quality_institution_count*d.quality_triplicates,93);assert.equal(d.quantity_unit_count*d.quantity_duplicates,22);near(d.reported_daily_L_ton/d.reported_yield_L_h_ton,8);near(d.sd_TDS_ppm/d.mean_TDS_ppm,13.46/28.37);assert.equal(d.actual_heavy_metal_clearance,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
