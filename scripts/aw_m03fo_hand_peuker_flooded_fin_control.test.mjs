import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fo_hand_peuker_flooded_fin_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.heliyon.2019.e02752");});
test('source arithmetic and negative controls',()=>{near(1-d.filled_fins_L_kWh/d.unfilled_fins_L_kWh,d.relative_drop);near(1/d.unfilled_fins_L_kWh,d.unfilled_SEC);near(1/d.filled_fins_L_kWh,d.filled_SEC);near(d.filled_SEC/d.unfilled_SEC,d.sec_multiplier);assert.equal(d.actual_daily_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
