import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jr_rotatable_silica_annualization_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.5004/dwt.2023.29801");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.max_g_m2_day/1000*d.conditional_year_days,d.conditional_year_kg_m2);near(d.max_g_m2_day/1000*d.scenario_productive_days,d.conditional_180day_kg_m2);near(d.reported_cost_usd_kg*d.conditional_year_days/d.scenario_productive_days,d.conditional_cost_if_same_annual_numerator);assert.equal(d.observed_year_kg,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
