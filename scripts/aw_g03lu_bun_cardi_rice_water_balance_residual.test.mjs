import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lu_bun_cardi_rice_water_balance_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://techno-srj.itc.edu.kh/public/journal/document/Journal%203.pdf");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{const cols=a=>a.reduce((s,r)=>s.map((v,i)=>v+r[i]),[0,0,0]);const sum=a=>a.reduce((s,v)=>s+v,0);cols(d.wet_rows_mm).forEach((v,i)=>near(v,d.wet_row_component_sums[i]));cols(d.dry_rows_mm).forEach((v,i)=>near(v,d.dry_row_component_sums[i]));near(sum(d.wet_row_component_sums),d.wet_row_total_mm);near(sum(d.dry_row_component_sums),d.dry_row_total_mm);near(sum(d.wet_reported_components_mm),d.wet_reported_total_mm);near(sum(d.dry_reported_components_mm),d.dry_reported_total_mm);near(d.wet_row_total_mm-d.wet_reported_total_mm,2);near(d.dry_row_total_mm-d.dry_reported_total_mm,10);near(d.wet_reported_l_rai,d.wet_reported_total_mm*d.rai_m2);near(d.dry_reported_l_rai,d.dry_reported_total_mm*d.rai_m2);assert.ok(d.dry_reported_irrigation_mm<d.dry_reported_total_mm);assert.equal(d.actual_local_deficit_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
