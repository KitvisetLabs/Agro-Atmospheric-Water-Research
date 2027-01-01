import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mh_pangola_yabucoa_service_and_gross_returns.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/view/12710");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.pangola_capacity_head_acre/d.guinea_kudzu_capacity_head_acre,d.capacity_ratio);near(d.pangola_gross_usd_acre_by_year.reduce((a,b)=>a+b),d.pangola_two_year_gross_usd_acre);near(d.guinea_kudzu_gross_usd_acre_by_year.reduce((a,b)=>a+b),d.guinea_kudzu_two_year_gross_usd_acre);near(d.guinea_kudzu_two_year_gross_usd_acre-d.pangola_two_year_gross_usd_acre,d.conditional_gross_difference_usd_acre);assert.equal(d.crop_irrigation_l,null);assert.equal(d.actual_delivery_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
