import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lm_itenas_ac_analyte_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://eproceeding.itenas.ac.id/index.php/ftsp/article/view/2758");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.flag_categories.length/d.analyte_categories,d.category_fraction);assert.equal(d.brands,4);assert.equal(d.concentrations,null);assert.equal(d.individual_sample_failure_rate,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
