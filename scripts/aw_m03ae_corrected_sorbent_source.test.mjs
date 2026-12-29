import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ae_corrected_sorbent_source.json',import.meta.url),'utf8'));
test('revision-aware eligibility',()=>{const d=read(),ok=({version,corrected,sha})=>Date.parse(version)>=Date.parse(d.update_date)&&corrected===true&&/^[0-9a-f]{64}$/.test(sha??'');assert(!ok({version:d.published,corrected:true,sha:'a'.repeat(64)}));assert(!ok({version:d.update_date,corrected:false,sha:'a'.repeat(64)}));assert(!ok({version:d.update_date,corrected:true,sha:null}));assert(ok({version:d.update_date,corrected:true,sha:'a'.repeat(64)}));assert(d.corrected_source_data_sha===null&&d.actual_corrected_figure_result===null);});
test('abstract range not cost proof',()=>{const d=read();assert(Math.abs(d.reported_productivity_L_kg_day[1]/d.reported_productivity_L_kg_day[0]-1.3793103448275863)<1e-10);assert(d.actual_local_L===null&&d.actual_cost===null&&d.actual_quality===null);});
