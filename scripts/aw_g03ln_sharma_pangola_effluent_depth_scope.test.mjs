import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ln_sharma_pangola_effluent_depth_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.desal.2005.04.094");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.reported_irrigation*1600,d.conditional_if_depth_l_rai_y);near(d.conditional_if_depth_l_rai_y/365,d.conditional_if_depth_l_rai_day);assert.equal(d.printed_unit,'mm/ha/y');assert.equal(d.actual_plot_volume_l,null);assert.equal(d.actual_pangola_crop_demand,null);assert.equal(d.qualified_water,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
