import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kz_margonda_condensate_month_unit_quality_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.lontar.ui.ac.id/detail?id=9999920570637&lokasi=lokal");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.aggregate_daily_l*30,d.conditional_30day_total_l);near(d.monthly_number_printed,d.conditional_30day_total_l);assert.equal(d.monthly_unit_printed,'L/hari');assert.ok(d.total_coliform_min_mpn>0);assert.equal(d.mpn_sample_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
