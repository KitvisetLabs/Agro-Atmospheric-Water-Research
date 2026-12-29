import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03m_saffron_pv_economics.json',import.meta.url),'utf8'));
test('dimensional consequence conditional on denominator',()=>{const d=read(),x=d.reported_specific_MJ_per_g;assert(Math.abs(x/3.6*1000-139144.44444444444)<1e-8);assert(Math.abs(x/3.6-139.14444444444445)<1e-10);assert(d.gram_denominator_identified===null&&d.actual_water_SEC_kWh_L===null);});
test('agronomic result does not imply economic readiness',()=>{const d=read();assert(d.beds===2);assert(d.reported_economic_return==='negative');assert(d.actual_crop_yield_quantities===null&&d.actual_local_L===null&&d.actual_local_cost===null);});
