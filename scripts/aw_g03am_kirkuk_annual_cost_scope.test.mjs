import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03am_kirkuk_annual_cost_scope.json',import.meta.url),'utf8'));
test('source annuity and cost factor',()=>{const d=read();const g=(1+d.interest)**d.years,crf=d.interest*g/(g-1),sff=d.interest/(g-1);assert(Math.abs((1+d.maintenance_fraction_fac)*crf-d.salvage_fraction_capital*sff-d.annual_factor)<1e-12)});test('implied denominator versus conditional area',()=>{const d=read();assert(d.capital_usd.every((v,i)=>Math.abs(v*d.annual_factor/d.reported_cost_usd_kg[i]-d.implied_annual_kg[i])<1e-12));assert(d.implied_annual_kg.every((x,i)=>x>d.conditional_november_annual_kg[i]))});test('actual yearly and quality not supplied',()=>{const d=read();assert(d.actual_annual_output===null&&d.actual_accepted_lcow===null)});
