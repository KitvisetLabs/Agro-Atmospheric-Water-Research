import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kk_reidy_filter_gate_downtime_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patentimages.storage.googleapis.com/23/c1/f0/a857343aba0eb3/US5203989.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.synthetic_hours_total-d.synthetic_filter_hold_hours)*d.synthetic_gross_l_h,d.conditional_active_l);near((d.synthetic_hours_total-d.synthetic_filter_hold_hours)*d.synthetic_energy_active_kwh_h+d.synthetic_filter_hold_hours*d.synthetic_idle_kwh_h,d.conditional_kwh);near(d.conditional_kwh/d.conditional_active_l,d.conditional_kwh_l);assert.equal(d.actual_validated_UV,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
