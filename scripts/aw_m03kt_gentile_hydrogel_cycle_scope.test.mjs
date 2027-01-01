import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kt_gentile_hydrogel_cycle_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20230313507A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(const r of d.rows){near(r.ads-r.reg,r.delta);near(r.delta/(r.ads_h+r.reg_h),r.cycle_delta_per_h)}assert.equal(d.actual_collected_l,null);assert.ok(d.rows[1].delta/d.rows[0].delta>d.rows[1].cycle_delta_per_h/d.rows[0].cycle_delta_per_h)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
