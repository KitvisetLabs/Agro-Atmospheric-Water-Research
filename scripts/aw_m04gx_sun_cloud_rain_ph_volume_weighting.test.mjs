import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gx_sun_cloud_rain_ph_volume_weighting.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ira.lib.polyu.edu.hk/handle/10397/6321?mode=simple");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(d.rain_vwm_pH-d.cloud_vwm_pH),d.conditional_h_activity_ratio);near(1-d.reported_ammonium_cation_fraction,d.conditional_remaining_cation_fraction);assert.ok(d.cloud_samples!==d.precip_events);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
