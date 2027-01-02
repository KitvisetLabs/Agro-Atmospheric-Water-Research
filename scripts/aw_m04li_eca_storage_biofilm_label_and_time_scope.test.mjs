import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04li_eca_storage_biofilm_label_and_time_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www3.ufrb.edu.br/index.php/recet/en/article/download/5307/2901/22014");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((d.table_ac_ec_us_cm[1]-d.table_ac_ec_us_cm[0])/d.table_ac_ec_us_cm[0]*100,d.conditional_ec_increase_pct);near((d.table_ac_tds_mg_l[1]-d.table_ac_tds_mg_l[0])/d.table_ac_tds_mg_l[0]*100,d.conditional_tds_increase_pct);near(d.table_ac_ph[1]-d.table_ac_ph[0],d.ph_delta);assert.ok(d.biofilm_visual_day>d.chemistry_days);assert.equal(d.lab_microbiological_characterization,false);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
