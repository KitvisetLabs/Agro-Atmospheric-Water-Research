import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ad_alto_hospicio_fog_storage_scope.json',import.meta.url),'utf8'));
test('weekly arithmetic',()=>{const d=read();assert(d.source_mesh_m2*d.annual_model_l_m2_day*7===297500);assert(Math.abs(d.weekly_demand_l/(d.annual_model_l_m2_day*7)-17142.857142857)<1e-8)});test('annual irrigation distinct',()=>{const d=read();assert(d.source_irrigation_mesh_m2*d.annual_model_l_m2_day*365===100375);assert(d.annual_irrigation_l!==d.weekly_demand_l)});test('toy stock',()=>{const d=read();assert(d.zero_supply_weeks_toy*d.weekly_demand_l===1200000);assert(d.actual_storage_l===null);assert(d.actual_accepted_fraction===null)})
