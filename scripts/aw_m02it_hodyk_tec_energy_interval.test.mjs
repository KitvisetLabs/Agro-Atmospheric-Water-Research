import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02it_hodyk_tec_energy_interval.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://journals.nubip.edu.ua/index.php/Energiya/en/article/view/52127");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1/d.sec_max_kwh_l,d.reciprocal_min_l_kwh);near(1/d.sec_min_kwh_l,d.reciprocal_max_l_kwh);near(d.sec_min_kwh_l*d.illustrative_price_usd_kwh,d.electricity_min_usd_l);near(d.sec_max_kwh_l*d.illustrative_price_usd_kwh,d.electricity_max_usd_l);assert.equal(d.actual_wall_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
