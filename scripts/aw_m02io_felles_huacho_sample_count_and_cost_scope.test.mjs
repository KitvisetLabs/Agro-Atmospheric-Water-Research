import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02io_felles_huacho_sample_count_and_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.cetjournal.it/cet/23/100/006.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_month_ml/d.calendar_days,d.mean_ml_per_calendar_day);near(d.table2_mean_ml*d.n,d.conditional_table2_total_ml);near(d.conditional_table2_total_ml-d.reported_month_ml,d.table2_residual_ml);assert.equal(d.calendar_days*9,d.nominal_nine_per_day_count);assert.equal(d.n,d.reported_samples);near(d.construction_peltier_usd/d.construction_hydropanel_usd,d.conditional_cost_ratio);assert.equal(d.actual_lcow,null);assert.equal(d.matched_wall_kwh_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
