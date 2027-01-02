import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kx_andalas_condensate_quality_range_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://jurnaldampak.ft.unand.ac.id/index.php/Dampak/article/download/899/269#page=5");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.positive_coliform_locations/d.locations,d.positive_fraction);near(d.cod_min_mg_l/d.class4_comparator_mg_l,d.cod_ratio_min);near(d.cod_max_mg_l/d.class4_comparator_mg_l,d.cod_ratio_max);assert.ok(d.coliform_min_table4<d.coliform_min_table5);assert.equal(d.actual_crop_clearance,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
