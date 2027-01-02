import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lh_poblete_fog_metal_censoring_and_threshold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.cientifica.edu.pe/bitstream/handle/20.500.12805/3571/TL-Poblete%20S-Ext.pdf?sequence=1");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(Math.max(...d.pb_reported_fig9_mg_l)/d.source_comparator_pb_drinking_mg_l,d.pb_max_to_comparator);assert.ok(d.cd_reporting_limit_mg_l>d.source_comparator_cd_drinking_mg_l);assert.equal(d.cd_laboratory_relation,'<');assert.equal(d.cd_exact_concentration_mg_l,null);assert.equal(d.cd_exceedance_established,false);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
