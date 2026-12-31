import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hg_ferreira_week_annual_condensate_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.18677/Agrarian_Academy_2016b14");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.days_school/d.synthetic_days_week,d.conditional_weeks);near(d.author_week_l*d.conditional_weeks,d.conditional_total_l);near(d.conditional_total_l-d.author_year_l,d.conditional_residual_l);near(d.author_year_l/d.reported_demand_year_l,d.author_year_to_demand);assert.ok(d.conditional_residual_l>0);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
