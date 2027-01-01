import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lw_oh_korea_rice_water_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/agriculture15212238");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.conditional_2md2_mm,d.cf_reported_mm*(1-d.reported_reduction_2md2_pct/100));near(d.conditional_4md2_mm,d.cf_reported_mm*(1-d.reported_reduction_4md2_pct/100));near(d.conditional_2md2_l_rai,d.conditional_2md2_mm*d.rai_m2);near(d.conditional_4md2_l_rai,d.conditional_4md2_mm*d.rai_m2);assert.ok(d.conditional_4md2_mm<d.conditional_2md2_mm);assert.equal(d.actual_local_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
