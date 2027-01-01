import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jp_wrzesinsky_fog_sample_n_balance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.uni-muenster.de/imperia/md/content/landschaftsoekologie/klima/pdf/2004_wrzesinsky_diss.pdf#page=14");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.samples*d.median_sample_ml/1000,d.invalid_median_times_count_l);near(d.fog_n_kg_ha_year+d.wet_only_n_kg_ha_year,d.component_sum_kg_ha_year);near(d.throughfall_n_kg_ha_year-d.component_sum_kg_ha_year,d.throughfall_minus_sum);assert.equal(d.actual_total_sample_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
