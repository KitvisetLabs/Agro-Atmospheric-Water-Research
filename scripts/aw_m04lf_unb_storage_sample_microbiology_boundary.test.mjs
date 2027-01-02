import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lf_unb_storage_sample_microbiology_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://sigaa.unb.br/sigaa/public/programa/defesas.jsf?id=927&lc=pt_BR");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.max_tds_mg_l*d.tank_capacity_l/1000,d.conditional_full_homogeneous_tds_g);assert.equal(d.ecoli_reported,'not detected in tested samples');assert.equal(d.actual_sample_count,null);assert.equal(d.tank_actual_volume_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
