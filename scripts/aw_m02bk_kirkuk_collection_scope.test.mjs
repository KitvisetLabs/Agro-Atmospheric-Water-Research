import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bk_kirkuk_collection_scope.json',import.meta.url),'utf8'));
test('opposite ranking different windows',()=>{const d=read();assert(d.november_ratio>1&&d.september_ratio<1);assert(Math.abs(d.november_average_accumulated_g_m2[0]/d.november_average_accumulated_g_m2[1]-d.november_ratio)<1e-12)});test('september units kept distinct',()=>{const d=read();assert(d.september_table_max_g[0]/d.september_table_max_g[1]===d.september_ratio)});test('unknown recovery',()=>{const d=read();assert(d.actual_modeled_overprediction===null&&d.actual_uncollected_droplets===null&&d.actual_water_accepted===null)});
