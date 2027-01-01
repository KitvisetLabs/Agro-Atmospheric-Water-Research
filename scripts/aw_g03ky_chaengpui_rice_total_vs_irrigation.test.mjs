import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ky_chaengpui_rice_total_vs_irrigation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://water.rid.go.th/hwm/cropwater/iwmd/omdirrw/paper/paper014.pdf#page=6");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.baseline_irrigation_mm+d.rain_mm,d.baseline_total_mm);near(d.awd_irrigation_mm+d.rain_mm,d.awd_total_mm);near((d.baseline_irrigation_mm-d.awd_irrigation_mm)*1600,d.delta_l_rai);near((d.baseline_irrigation_mm-d.awd_irrigation_mm)/d.baseline_irrigation_mm*100,d.irrigation_saving_pct);near((d.baseline_total_mm-d.awd_total_mm)/d.baseline_total_mm*100,d.total_saving_pct);assert.ok(d.irrigation_saving_pct>d.total_saving_pct);assert.equal(d.local_awg_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
