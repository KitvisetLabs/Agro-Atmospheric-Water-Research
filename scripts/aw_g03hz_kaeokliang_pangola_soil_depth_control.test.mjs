import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hz_kaeokliang_pangola_soil_depth_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://nutrition.dld.go.th/images/research/research2561.pdf#page=164");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(d.after_bulk_Mg_m3[i]-d.before_bulk_Mg_m3[i],d.layer_difference[i]);near(d.reported_soil_carbon_change_Mg_rai[i]*6.25,d.conditional_Mg_ha[i]);}near(d.before_bulk_Mg_m3.reduce((a,b)=>a+b)/3,d.conditional_equal_depth_before);near(d.after_bulk_Mg_m3.reduce((a,b)=>a+b)/3,d.conditional_equal_depth_after);near(d.after_bulk_Mg_m3[0]/d.before_bulk_Mg_m3[0]-1,d.conditional_top_relative);assert.ok(d.layer_difference[1]<0);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
