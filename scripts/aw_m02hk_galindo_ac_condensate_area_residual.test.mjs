import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hk_galindo_ac_condensate_area_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.energy-proceedings.org/wp-content/uploads/2020/03/1073_Paper_0602113139.pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.unit_count.reduce((a,b)=>a+b,0),67);near(d.unit_count.reduce((a,b,i)=>a+b*d.measured_l_h[i],0)*d.conditional_hours,d.conditional_total_l_day);for(let i=0;i<3;i++)near(d.predicted_l_h[i]-d.measured_l_h[i],d.prediction_minus_measured[i]);near(d.conditional_total_l_day/d.assumed_l_m2,d.conditional_area_m2);near(d.printed_area_m2*d.assumed_l_m2-d.conditional_total_l_day,d.implied_l_residual);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
