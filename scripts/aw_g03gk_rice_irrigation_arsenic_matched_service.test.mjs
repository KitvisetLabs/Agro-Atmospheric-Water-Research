import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gk_rice_irrigation_arsenic_matched_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://linquist.ucdavis.edu/sites/g/files/dgvnsk6581/files/inline-files/2015-Linquist-et-al-GCB-AWD-and-GHG-in-AR.pdf#page=7");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.irrigation_mean_m3_ha.slice(1).forEach((v,i)=>near(1-v/d.irrigation_mean_m3_ha[0],d.reduction[i]));near(d.grain_as_RS_ug_kg[1]/d.grain_as_RS_ug_kg[0]-1,d.early_awd_RS_as_change);near(d.grain_as_RR_ug_kg[1]/d.grain_as_RR_ug_kg[0]-1,d.early_awd_RR_as_change);near(d.irrigation_mean_m3_ha[0]-d.irrigation_mean_m3_ha[1],d.early_awd_irrigation_saved_m3_ha);near(d.early_awd_irrigation_saved_m3_ha*d.conditional_diesel_l_m3*d.historical_usd_l,d.conditional_saving_usd_ha);assert.equal(d.actual_awg_l,null);assert.equal(d.actual_crop_qualified_water,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
