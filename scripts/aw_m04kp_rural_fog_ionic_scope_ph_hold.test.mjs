import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kp_rural_fog_ionic_scope_ph_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://aaqr.org/articles/aaqr-23-05-oa-0098.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ammonium_pct+d.sulfate_pct,d.combined_pct);near(10**(d.ph[1]-d.ph[0]),d.conditional_hplus_ratio);assert.ok(d.ph[1]<7);assert.ok(d.sample_days<d.calendar_days);assert.equal(d.alkaline_wording_hold,true);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
