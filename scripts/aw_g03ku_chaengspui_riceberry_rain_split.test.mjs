import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ku_chaengspui_riceberry_rain_split.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://water.rid.go.th/hwm/cropwater/iwmd/omdirrw/paper/paper015.pdf#page=6");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.sri_irrigation_visual_mm+d.rain_mm,d.sri_total_mm);assert.ok(d.sri_irrigation_ocr_mm+d.rain_mm!==d.sri_total_mm);near(d.wl_irrigation_mm-d.awd_irrigation_mm,d.irrigation_saved_mm);near(d.irrigation_saved_mm*1600,d.irrigation_saved_l_rai);near(d.irrigation_saved_mm/d.wl_irrigation_mm*100,d.irrigation_saved_pct);near(d.irrigation_saved_mm/d.wl_total_mm*100,d.total_saved_pct);assert.equal(d.actual_awg_service,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
