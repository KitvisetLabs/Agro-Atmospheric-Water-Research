import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lj_cimahi_condensate_censored_mpn.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://jurnal.upnyk.ac.id/index.php/kejuangan/article/download/1518/1390");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.turbidity_reduction_pct,(d.turbidity_raw_ntu-d.turbidity_filtered_ntu)/d.turbidity_raw_ntu*100);assert.equal(d.tds_raw_mg_l,d.tds_filtered_mg_l);assert.equal(d.mpn_coliform_raw,'<2');assert.equal(d.mpn_ecoli_filtered,'<2');assert.equal(d.confirmed_zero,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
