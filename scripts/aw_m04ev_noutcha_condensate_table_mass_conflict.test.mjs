import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ev_noutcha_condensate_table_mass_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.primescholars.com/articles/quantity-and-quality-of-water-condensate-from-air-conditioners-and-its-potential-uses-at-the-university-of-port-harcourt-nigeria.pdf#page=2");});
test('source arithmetic and negative controls',()=>{assert.equal(d.bacterial_CFU_ml.length,d.sample_columns);assert.equal(d.bacterial_CFU_ml.filter(v=>v>d.printed_historical_threshold_CFU_ml).length,d.above_threshold_count);near(d.above_threshold_count/d.sample_columns,d.above_fraction);near(d.sample_I_chloride_mg_L/d.sample_I_TDS_mg_L,d.conditional_chloride_tds_ratio);assert.equal(d.qualified_lot,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
