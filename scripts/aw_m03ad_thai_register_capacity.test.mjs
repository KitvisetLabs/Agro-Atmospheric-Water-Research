import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ad_thai_register_capacity.json',import.meta.url),'utf8'));
test('rating, tank and conditional cost',()=>{const d=read();assert(d.tank_L!==d.rated_L_day);assert(Math.abs(d.rated_power_kW*24/d.rated_L_day-.39529411764705885)<1e-12);const m=d.listed_THB/(d.synthetic_life_years*365*d.rated_L_day);assert(Math.abs(m-.8541498791297341)<1e-9);assert(Math.abs(d.listed_THB/(10*365*8.5)-2*m)<1e-10);});
test('registry has no measured local proof',()=>{const d=read();assert(d.warranty_years===1&&d.includes_VAT_delivery_install);assert(d.actual_local_L===null&&d.actual_energy===null&&d.actual_lifetime===null&&d.actual_quote===null&&d.actual_quality===null);});
