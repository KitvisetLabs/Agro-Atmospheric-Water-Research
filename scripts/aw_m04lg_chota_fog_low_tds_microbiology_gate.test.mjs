import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lg_chota_fog_low_tds_microbiology_gate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.inudi.edu.pe/tij/es/article/view/639");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.samples/d.points/d.months,d.conditional_average_samples_point_month);near(d.total_coliform_range_mpn_100ml[1]/d.total_coliform_range_mpn_100ml[0],d.coliform_upper_to_lower_ratio);near(d.e_coli_reported_range_mpn_100ml[1]/d.e_coli_reported_range_mpn_100ml[0],d.e_coli_upper_to_lower_ratio);assert.ok(d.tds_range_mg_l[1]<30&&d.e_coli_reported_range_mpn_100ml[0]>0);assert.equal(d.actual_microbe_clearance,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
