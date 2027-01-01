import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kv_ledermueller_2025_power_unit_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02KV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.justia.com/patent/20250034847");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.synthetic_p_kw*d.synthetic_windows_h[i]/d.synthetic_water_l,d.synthetic_specific_energy_kwh_l[i]);near(d.synthetic_p_kw*1000/d.synthetic_water_l,d.printed_threshold_w_per_l);assert.ok(d.synthetic_specific_energy_kwh_l[0]!==d.synthetic_specific_energy_kwh_l[1]);assert.equal(d.actual_duration_h,null);assert.equal(d.actual_specific_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
