import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kt_morgan_2005_mixed_supply.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US6931756B2/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_dispensed_l+d.synthetic_closing_l+d.synthetic_loss_l-d.synthetic_opening_l-d.synthetic_external_l,d.synthetic_atmospheric_l);near(d.synthetic_kwh/d.synthetic_dispensed_l,d.synthetic_gross_kwh_l);near(d.synthetic_kwh/d.synthetic_atmospheric_l,d.synthetic_atmospheric_kwh_l);assert.ok(d.synthetic_atmospheric_kwh_l>d.synthetic_gross_kwh_l);assert.equal(d.actual_atmospheric_fraction,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
