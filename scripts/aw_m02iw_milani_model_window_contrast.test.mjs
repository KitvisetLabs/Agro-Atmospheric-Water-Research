import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02iw_milani_model_window_contrast.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0378778814002618");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.model_validation_l/d.model_validation_days,d.window_mean_l_day);near(d.abu_dhabi_model_kl_y*1000/365,d.conditional_annual_mean_l_day);near(d.conditional_annual_mean_l_day/d.window_mean_l_day,d.comparison_ratio);assert.equal(d.actual_wall_sec,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
