import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ie_suryaningsih_tec_day_power_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1063/1.4941874");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.tec_w/1000/d.water_l_h,d.conditional_sec);near(d.water_l_h*d.predicted_sun_h,d.conditional_8h_l);near(d.water_l_h*24,d.conditional_24h_l);near(d.table2_w*24*3.6/d.table2_day_l,739.7260273972603);assert.equal(d.qualified_wall_sec,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
