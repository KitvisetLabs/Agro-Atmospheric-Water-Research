import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01iw_azad_barley_awn_fog_area.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acs.langmuir.5b02430");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.water_ug_cm2*1e-6*10000*60/d.window_min,d.conditional_g_m2_h);near(d.spread_ug_cm2*1e-6*10000*60/d.window_min,d.conditional_spread_g_m2_h);near(d.adv_deg-d.rec_deg,d.angle_diff_deg);assert.equal(d.field_rate,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
