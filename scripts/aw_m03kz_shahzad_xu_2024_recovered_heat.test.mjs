import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kz_shahzad_xu_2024_recovered_heat.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03KZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/GB2624409A/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_regeneration_required_kwh_th-d.synthetic_adsorption_heat_kwh_th-d.synthetic_sink_heat_kwh_th,d.synthetic_naive_extra_heat_kwh_th);near(d.synthetic_regeneration_required_kwh_th-(d.synthetic_adsorption_heat_kwh_th+d.synthetic_sink_heat_kwh_th-d.synthetic_overlap_kwh_th),d.synthetic_nonoverlap_extra_heat_kwh_th);assert.ok(d.synthetic_nonoverlap_extra_heat_kwh_th>d.synthetic_naive_extra_heat_kwh_th);assert.equal(d.actual_heat_recovery,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
