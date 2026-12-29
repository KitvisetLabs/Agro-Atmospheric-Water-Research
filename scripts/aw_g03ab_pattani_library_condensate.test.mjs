import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ab_pattani_library_condensate.json',import.meta.url),'utf8'));
test('printed means only',()=>{const d=read(),avg=x=>x.reduce((a,b)=>a+b,0)/x.length;assert(Math.abs(avg(d.before_printed)-61.5)<1e-9);assert(Math.abs(avg(d.after_printed)-56.1)<1e-9);assert(Math.abs(avg(d.before_printed)-avg(d.after_printed)-5.4)<1e-9)});test('meter discrepancy',()=>{const d=read();assert(Math.abs(d.first_after_readings[1]-d.first_after_readings[0]-5.6)<1e-8);assert(d.after_printed[0]===55.8);assert(d.actual_meter_verified===false);assert(d.reported_savings_day!==5.4)});test('separate energy and water',()=>{const d=read();assert(d.condensate_l_h*d.hours_day===60);assert(d.actual_irrigation_available===null);assert(d.actual_net_saving===null)})
