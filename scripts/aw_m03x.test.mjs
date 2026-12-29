import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03x_lm002_mof_source.json',import.meta.url),'utf8'));
test("headline model vs measured cycle and theoretical prototype boundary",()=>{const d=read();assert(Math.abs(d.lab_L_kg_cycle*d.lab_MOF_g-.4296)<1e-9);assert(Math.abs(d.lab_L_kg_cycle/d.lab_predicted_uptake_L_kg-.96)<1e-9);assert(Math.abs(d.modeled_L_kg_day/d.lab_L_kg_cycle-11.666666666666666)<1e-9);assert(Math.abs(d.outdoor_potential_L_kg*d.outdoor_prototype_MOF_g-.402)<1e-9);assert(d.lab_active_cooling&&d.outdoor_active_cooling_for_visualization);});test("model to observed local performance promotion blocked",()=>{const d=read();assert(d.modeled_L_m2_day>0&&d.actual_24h_field_L_kg===null);assert(d.actual_paid_cost===null&&d.actual_local_L===null);});
