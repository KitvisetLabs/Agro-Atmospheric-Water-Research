import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02w_mof_desert_field.json',import.meta.url),'utf8'));
test("actual comparable mass-normalized values distinct from model",()=>{const d=read(),q=x=>x.water_g/1000/x.mass_kg;assert(Math.abs(q(d.MOF801_desert)-.1)<1e-9);assert(Math.abs(q(d.MOF801_lab)-.1418181818181818)<1e-9);assert(Math.abs(q(d.MOF303_lab)-.2333333333333333)<1e-9);assert(Math.abs(q(d.MOF303_lab)/q(d.MOF801_lab)-1.6452991452991452)<1e-9);assert(Math.abs(d.prior_2017_modeled_L_kg_day/q(d.MOF801_desert)-28)<1e-9);});test("algebraic mass is no actual local design",()=>{const d=read(),r=d.MOF801_desert.water_g/1000/d.MOF801_desert.mass_kg;assert(Math.abs(d.synthetic_target_L/r-10)<1e-9);assert(d.actual_field_acceptance===null&&d.actual_cost===null&&d.actual_local===null);});
