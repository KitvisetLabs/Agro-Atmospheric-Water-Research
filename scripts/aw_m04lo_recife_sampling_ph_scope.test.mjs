import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lo_recife_sampling_ph_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://publicacoes.amigosdanatureza.org.br/index.php/forum_ambiental/pt_BR/article/download/3360/3331/7901");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(Math.max(...d.ec_us_cm)/Math.min(...d.ec_us_cm),d.ec_max_min_ratio);near(Math.max(...d.tds_mg_l)/Math.min(...d.tds_mg_l),d.tds_max_min_ratio);assert.ok(Math.min(...d.table_ph)!==d.prose_ph_low);assert.equal(d.ecoli_report_absent_count,d.samples);assert.equal(d.total_coliform_current_rows_reported,0);assert.equal(d.raw_lab,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
