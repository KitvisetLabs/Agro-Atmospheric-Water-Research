import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ia_breuer_fog_aliquot_time_heterogeneity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.16993/tellusb.35");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.aliquot_ml*3600/d.median_seconds,d.conditional_median_collect_ml_h);near(d.traditional_interval_min*60/d.median_seconds,d.conditional_frequency_ratio);near(d.event_median_seconds*d.event_median_wind_m_s,d.conditional_advective_m);assert.equal(d.actual_bulk_delivered_water_l,null);assert.equal(d.potability,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
